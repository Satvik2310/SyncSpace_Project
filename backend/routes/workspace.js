const express = require("express");
const router = express.Router();
const {
  createWorkspace,
  getAllWorkspaces,
  addMember,
  deleteWorkspace,
  updateWorkspace,
  getUserWorkspaces, 
  getWorkspaceById,
  getWorkspaceMembers,
  saveWorkspaceContent,
} = require("../controllers/workspaceController");

const protect = require("../middleware/authMiddleware");

// Protected routes (only logged-in users)
router.post("/create", protect, createWorkspace);
router.get("/all", protect, getAllWorkspaces);
router.post("/add-member", protect, addMember);
router.delete("/:id", protect, deleteWorkspace);
router.put("/:id", protect, updateWorkspace); 
router.get("/member", protect, getUserWorkspaces);
router.get("/:id", protect, getWorkspaceById);
router.get("/:id/members", protect, getWorkspaceMembers);
router.put("/:id/content", protect, saveWorkspaceContent);


module.exports = router;
