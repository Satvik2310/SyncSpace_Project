const Message = require("../models/Message");
const Workspace = require("../models/Workspace");
const User = require("../models/User");

// 📨 Send a new message
exports.sendMessage = async (req, res) => {
  try {
    const { workspaceId, content } = req.body;
    const userId = req.user.id; // from authMiddleware

    if (!workspaceId || !content) {
      return res.status(400).json({ message: "workspaceId and content are required." });
    }

    // ✅ Verify workspace exists
    const workspace = await Workspace.findById(workspaceId);
    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    // ✅ Check user is part of this workspace
    const isMember =
      workspace.createdBy.toString() === userId ||
      workspace.members.some((m) => m.user.toString() === userId);

    if (!isMember) {
      return res.status(403).json({ message: "You are not a member of this workspace." });
    }

    // ✅ Create and save message
    const message = new Message({
      workspace: workspaceId,
      sender: userId,
      content,
    });

    const savedMessage = await message.save();
    const populated = await savedMessage.populate("sender", "name email profileImage");

    // Socket.io broadcast (if socket connected)
    if (req.io) {
      req.io.to(workspaceId).emit("newMessage", populated);
    }

    res.status(201).json(populated);
  } catch (err) {
    console.error("❌ Error sending message:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// 💬 Get all messages for a workspace
exports.getMessages = async (req, res) => {
  try {
    const { workspaceId } = req.params;

    const messages = await Message.find({ workspace: workspaceId })
      .populate("sender", "name email profileImage")
      .sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (err) {
    console.error("❌ Error fetching messages:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// 🗑️ Optional: Delete a message (only sender or admin can delete)
exports.deleteMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.user.id;

    const message = await Message.findById(messageId);
    if (!message) return res.status(404).json({ message: "Message not found" });

    if (message.sender.toString() !== userId) {
      return res.status(403).json({ message: "You can delete only your own messages." });
    }

    await message.deleteOne();
    res.status(200).json({ message: "Message deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting message:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
