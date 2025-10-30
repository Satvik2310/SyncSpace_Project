const Kanban = require("../models/Kanban");
const Notification = require("../models/Notification");
const mongoose = require("mongoose");

// ✅ Get or create a Kanban board for a workspace
exports.getBoard = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    console.log("📦 workspaceId received:", workspaceId);

    if (!workspaceId) {
      return res.status(400).json({ message: "Workspace ID is required" });
    }

    let board = await Kanban.findOne({ workspace: workspaceId })
      .populate("columns.todo.assignedTo", "name email")
      .populate("columns.inprogress.assignedTo", "name email")
      .populate("columns.done.assignedTo", "name email");

    if (!board) {
      board = new Kanban({
        workspace: workspaceId,
        columns: { todo: [], inprogress: [], done: [] },
      });
      await board.save();
      console.log("🆕 New Kanban board created for workspace:", workspaceId);
    }

    res.json(board);
  } catch (err) {
    console.error("❌ Error fetching Kanban:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Add a new task + send notification
exports.addTask = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const { title, description, assignedTo } = req.body;
    const userId = req.user?._id; // From auth middleware
    const adminName = req.user?.name || "Unknown User";

    console.log("🎯 Incoming task request:");
    console.log("➡️ Workspace ID:", workspaceId);
    console.log("➡️ Title:", title);
    console.log("➡️ Description:", description);
    console.log("➡️ AssignedTo (raw):", assignedTo);
    console.log("👤 Request User (from token):", req.user);

    // Find existing Kanban
    const kanban = await Kanban.findOne({ workspace: workspaceId });
    if (!kanban) {
      console.warn("⚠️ Kanban board not found for workspace:", workspaceId);
      return res.status(404).json({ message: "Kanban board not found" });
    }

    // Convert assignedTo to ObjectId if valid
    let assignedUser = null;
    if (assignedTo && mongoose.Types.ObjectId.isValid(assignedTo)) {
      assignedUser = new mongoose.Types.ObjectId(assignedTo);
      console.log("✅ assignedTo converted to ObjectId:", assignedUser);
    } else {
      console.warn("⚠️ assignedTo invalid or missing:", assignedTo);
    }

    // Create new task
    const newTask = {
      title,
      description: description || "",
      assignedTo: assignedUser,
      createdBy: userId,
      status: "todo",
    };

    console.log("📝 New Task Object Prepared:", newTask);

    // Push to todo column
    kanban.columns.todo.push(newTask);
    await kanban.save();

    const savedTask =
      kanban.columns.todo[kanban.columns.todo.length - 1].toObject();
    console.log("💾 Task saved to Kanban:", savedTask);

    // ✅ Notification logic
    if (assignedUser) {
      const notificationMsg = `${adminName} assigned you a new task: "${title}"`;

      const notification = await Notification.create({
        workspaceId,
        message: notificationMsg,
        sender: adminName,
        receiver: assignedUser,
      });

      // Emit real-time event
      req.io?.to(workspaceId)?.emit("newNotification", notification);
      console.log("🔔 Notification created & emitted:", notificationMsg);
    } else {
      console.log("📭 No notification sent (no assigned user)");
    }

    // Emit Kanban update
    req.io?.to(workspaceId)?.emit("kanban:taskAdded", savedTask);
    console.log("📡 Kanban update emitted to workspace:", workspaceId);

    return res.status(201).json({
      message: "Task added successfully",
      newTask: savedTask,
      updatedBoard: kanban,
    });
  } catch (error) {
    console.error("❌ Error adding task:", error);
    res.status(500).json({
      message: "Error adding task",
      error: error.message,
    });
  }
};

// ✅ Move task between columns
exports.moveTask = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const { taskId, fromCol, toCol } = req.body;

    console.log("🔄 Move task request:", { workspaceId, taskId, fromCol, toCol });

    const board = await Kanban.findOne({ workspace: workspaceId });
    if (!board) return res.status(404).json({ message: "Board not found" });

    if (!board.columns[fromCol] || !board.columns[toCol]) {
      return res.status(400).json({ message: "Invalid column name" });
    }

    const taskIndex = board.columns[fromCol].findIndex(
      (task) => task._id.toString() === taskId.toString()
    );

    if (taskIndex === -1) {
      console.warn(`⚠️ Task ${taskId} not found in ${fromCol}`);
      return res.status(404).json({ message: "Task not found in source column" });
    }

    const [task] = board.columns[fromCol].splice(taskIndex, 1);
    task.status = toCol;
    board.columns[toCol].push(task);
    await board.save();

    console.log(`✅ Task ${taskId} moved from ${fromCol} → ${toCol}`);

    req.io?.to(workspaceId)?.emit("kanban:taskMoved", { taskId, fromCol, toCol });

    res.status(200).json({
      message: "Task moved successfully",
      updatedBoard: board,
    });
  } catch (err) {
    console.error("❌ Error moving task:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Delete task
exports.deleteTask = async (req, res) => {
  try {
    const { workspaceId, taskId, column } = req.params;
    console.log("🗑️ Delete request:", { workspaceId, taskId, column });

    const board = await Kanban.findOne({ workspace: workspaceId });
    if (!board) return res.status(404).json({ message: "Board not found" });

    board.columns[column] = board.columns[column].filter(
      (t) => t._id.toString() !== taskId
    );
    await board.save();

    console.log(`✅ Task ${taskId} deleted from ${column}`);

    req.io?.to(workspaceId)?.emit("kanban:taskDeleted", taskId);
    res.json(board);
  } catch (err) {
    console.error("❌ Error deleting task:", err);
    res.status(500).json({ message: "Server error" });
  }
};
