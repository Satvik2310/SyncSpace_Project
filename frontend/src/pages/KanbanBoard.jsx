import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Loader2, Trash2 } from "lucide-react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { motion } from "framer-motion";

export default function KanbanBoard({ workspaceId, token, socket }) {
  const [board, setBoard] = useState(null);
  const [members, setMembers] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch Kanban board
  useEffect(() => {
    const fetchBoard = async () => {
      console.log("📦 Fetching Kanban board for workspace:", workspaceId);
      try {
        const res = await axios.get(
          `http://localhost:8000/api/kanban/${workspaceId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("✅ Kanban fetched successfully:", res.data);
        setBoard(res.data);
      } catch (err) {
        console.error("❌ Error fetching Kanban:", err.response?.data || err);
      } finally {
        setLoading(false);
      }
    };
    if (workspaceId && token) fetchBoard();
  }, [workspaceId, token]);

  // ✅ Fetch Workspace Members
  useEffect(() => {
    const fetchMembers = async () => {
      console.log("👥 Fetching workspace members for:", workspaceId);
      try {
        const res = await axios.get(
          `http://localhost:8000/api/workspaces/${workspaceId}/members`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (Array.isArray(res.data.members)) {
          console.log("✅ Members fetched:", res.data.members);
          setMembers(res.data.members);
        } else {
          console.warn("⚠️ Unexpected members format:", res.data);
          setMembers([]);
        }
      } catch (err) {
        console.error("❌ Error fetching workspace members:", err);
      }
    };
    if (workspaceId && token) fetchMembers();
  }, [workspaceId, token]);

  useEffect(() => {
    console.log("👥 Members fetched (state):", members);
  }, [members]);

  // ✅ Move Task API
  const handleMoveTask = async (taskId, fromCol, toCol) => {
    console.log("🔄 Moving task:", { taskId, fromCol, toCol });
    try {
      await axios.put(
        `http://localhost:8000/api/kanban/${workspaceId}/move`,
        { taskId, fromCol, toCol },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("✅ Task move API success:", taskId);
      socket?.emit("kanban:taskMoved", { taskId, fromCol, toCol });
    } catch (err) {
      console.error("❌ Error moving task:", err.response?.data || err);
    }
  };

  // 🧠 Handle Drag End
  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const fromCol = source.droppableId;
    const toCol = destination.droppableId;

    if (fromCol === toCol && source.index === destination.index) return;

    console.log("🖐️ Drag event:", { fromCol, toCol });

    const movedTask = board.columns[fromCol][source.index];
    const updatedCols = { ...board.columns };

    updatedCols[fromCol].splice(source.index, 1);
    updatedCols[toCol].splice(destination.index, 0, {
      ...movedTask,
      status: toCol,
    });

    setBoard({ ...board, columns: updatedCols });
    handleMoveTask(movedTask._id, fromCol, toCol);
  };

  // ➕ Add Task
  const handleAddTask = async () => {
    if (!newTask.trim()) return alert("Enter a task title");
    if (!assignedTo) return alert("Select a member to assign");

    console.log("🆕 Adding new task:");
    console.log("➡️ Title:", newTask);
    console.log("➡️ Assigned To (selected):", assignedTo);
    console.log("🪪 Token sent:", token);

    try {
      const res = await axios.post(
        `http://localhost:8000/api/kanban/${workspaceId}/add`,
        { title: newTask, assignedTo },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("✅ Task add response:", res.data);

      const returned = res.data;
      if (returned?.updatedBoard?.columns) {
        console.log("📋 Updating board with full response");
        setBoard(returned.updatedBoard);
      } else if (returned?.newTask) {
        console.log("📋 Appending new task manually:", returned.newTask);
        setBoard((prev) => ({
          ...prev,
          columns: {
            ...prev.columns,
            todo: [...(prev.columns?.todo || []), returned.newTask],
          },
        }));
      }

      socket?.emit("kanban:taskAdded", returned.newTask || null);
      console.log("📡 Socket event emitted: taskAdded");

      setNewTask("");
      setAssignedTo("");
    } catch (err) {
      console.error("❌ Error adding task:", err.response?.data || err);
      alert("Failed to add task. Check backend logs.");
    }
  };

  // 🗑️ Delete Task
  const handleDeleteTask = async (col, taskId) => {
    console.log("🗑️ Deleting task:", { col, taskId });
    try {
      await axios.delete(
        `http://localhost:8000/api/kanban/${workspaceId}/${col}/${taskId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setBoard((prev) => {
        const newCols = { ...prev.columns };
        newCols[col] = newCols[col].filter((t) => t._id !== taskId);
        return { ...prev, columns: newCols };
      });

      socket?.emit("kanban:taskDeleted", taskId);
      console.log("✅ Task deleted & socket event emitted");
    } catch (err) {
      console.error("❌ Error deleting task:", err.response?.data || err);
    }
  };

  // 🌀 Loading State
  if (loading)
    return (
      <div className="flex justify-center items-center h-64 text-gray-500">
        <Loader2 className="animate-spin mr-2" /> Loading Kanban board...
      </div>
    );

  // ⚠️ Empty board
  if (!board)
    return <p className="text-center text-gray-500">No board found.</p>;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-3 gap-5">
        {["todo", "inprogress", "done"].map((col) => (
          <Droppable key={col} droppableId={col}>
            {(provided, snapshot) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className={`rounded-2xl p-4 border shadow-sm transition-colors ${
                  snapshot.isDraggingOver
                    ? "bg-indigo-50 border-indigo-300"
                    : "bg-white border-gray-200"
                } flex flex-col`}
              >
                <h3 className="font-semibold text-lg mb-3 capitalize">
                  {col === "todo"
                    ? "📝 To Do"
                    : col === "inprogress"
                    ? "⚙️ In Progress"
                    : "✅ Done"}
                </h3>

                <div className="space-y-3 flex-1 overflow-y-auto min-h-[60px]">
                  {board.columns?.[col]?.map((task, index) => (
                    <Draggable
                      key={task._id}
                      draggableId={task._id}
                      index={index}
                    >
                      {(provided) => (
                        <motion.div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="p-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm flex justify-between items-start cursor-grab"
                        >
                          <div>
                            <p className="font-medium text-gray-800">
                              {task.title}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              👤{" "}
                              {
                                members.find(
                                  (m) => m.id === task.assignedTo
                                )?.name || "Unassigned"
                              }
                            </p>
                          </div>
                          <button
                            onClick={() => handleDeleteTask(col, task._id)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            <Trash2 size={14} />
                          </button>
                        </motion.div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>

                {/* ➕ Add Task (only in TODO) */}
                {col === "todo" && (
                  <div className="mt-3 border-t pt-3">
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Add task..."
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        className="flex-1 border rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        onClick={handleAddTask}
                        className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-lg flex items-center gap-1"
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                    <select
                      value={assignedTo}
                      onChange={(e) => setAssignedTo(e.target.value)}
                      className="w-full border rounded-lg p-1 text-sm text-gray-700"
                    >
                      <option value="">Assign to member...</option>
                      {members.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.role})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
