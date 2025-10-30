const express = require("express");
const router = express.Router();
const {
  getBoard,
  addTask,
  moveTask,
  deleteTask,
} = require("../controllers/kanbanController");
const  protect  = require("../middleware/authMiddleware"); // same as your auth

// 🧩 Kanban Routes
router.get("/:workspaceId", protect, getBoard);
router.post("/:workspaceId/add", protect, addTask);
router.put("/:workspaceId/move", protect, moveTask);
router.delete("/:workspaceId/:column/:taskId", protect, deleteTask);

module.exports = router;
