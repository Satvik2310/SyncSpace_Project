const express = require("express");
const router = express.Router();
const { sendMessage, getMessages, deleteMessage } = require("../controllers/messageController");
const  protect  = require("../middleware/authMiddleware");

// ✅ Send a message
router.post("/", protect, sendMessage);

// ✅ Get all messages of a workspace
router.get("/:workspaceId", protect, getMessages);

// ✅ Delete a message
router.delete("/:messageId", protect, deleteMessage);

module.exports = router;
