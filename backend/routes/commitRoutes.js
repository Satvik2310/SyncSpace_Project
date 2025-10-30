import express from "express";
import Commit from "../models/Commit.js";

const router = express.Router();

// ➕ Create commit (log an activity)
router.post("/", async (req, res) => {
  try {
    const { workspaceId, userId, userName, action, details } = req.body;
    const commit = await Commit.create({
      workspaceId,
      userId,
      userName,
      action,
      details,
    });
    res.status(201).json(commit);
  } catch (err) {
    console.error("Commit create error:", err);
    res.status(500).json({ message: "Failed to create commit" });
  }
});

// 📜 Get all commits for a workspace
router.get("/:workspaceId", async (req, res) => {
  try {
    const commits = await Commit.find({ workspaceId: req.params.workspaceId })
      .sort({ timestamp: -1 });
    res.json(commits);
  } catch (err) {
    console.error("Fetch commit error:", err);
    res.status(500).json({ message: "Failed to fetch commits" });
  }
});

export default router;
