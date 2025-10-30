import express from "express";
import multer from "multer";
import fs from "fs";
import File from "../models/File.js";
import Commit from "../models/Commit.js";
import User from "../models/User.js"; // ✅ to fetch user name if only userId is passed

const router = express.Router();

// 📁 Ensure uploads folder exists
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// 🧠 Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_")),
});

const upload = multer({ storage });

// ======================================================
// 📤 POST — Upload file + Save to DB + Create Commit log
// ======================================================
router.post("/:workspaceId", upload.single("file"), async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const { userId, userName } = req.body;

    if (!workspaceId || !req.file) {
      return res.status(400).json({ message: "Missing workspace or file" });
    }

    const fileUrl = `http://localhost:8000/uploads/${req.file.filename}`;

    // ✅ Determine uploader name properly
    let uploaderName = "Guest";

    if (userName && userName !== "undefined" && userName.trim() !== "") {
      uploaderName = userName;
    } else if (userId && userId !== "undefined") {
      const user = await User.findById(userId).select("name");
      if (user) uploaderName = user.name;
    }

    // 🧩 Save file info to MongoDB
    const fileDoc = await File.create({
      workspaceId,
      uploadedBy: userId || null,
      uploaderName,
      filename: req.file.originalname,
      fileUrl,
      uploadedAt: new Date(),
    });

    // 📝 Save Commit (Activity Log)
    await Commit.create({
      workspaceId,
      userId: userId || null,
      userName: uploaderName,
      action: "uploaded a file",
      details: req.file.originalname,
      timestamp: new Date(),
    });

    // 🟢 Send response
    res.status(200).json({
      message: "✅ File uploaded successfully",
      file: fileDoc,
    });
  } catch (error) {
    console.error("❌ File upload error:", error);
    res.status(500).json({ message: "File upload failed" });
  }
});

// ======================================================
// 📄 GET — Fetch all files for a workspace
// ======================================================
router.get("/:workspaceId", async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const files = await File.find({ workspaceId }).sort({ uploadedAt: -1 });
    res.json(files);
  } catch (error) {
    console.error("❌ Fetch files error:", error);
    res.status(500).json({ message: "Failed to fetch files" });
  }
});

export default router;
