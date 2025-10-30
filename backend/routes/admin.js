const express = require("express");
const router = express.Router();
const User = require("../models/User");
const protect = require("../middleware/authMiddleware"); // JWT verify
const sendEmail = require("../utils/email"); // nodemailer

// Middleware to allow only admin
const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
};

// GET /api/admin/members - fetch only members
router.get("/members", protect, isAdmin, async (req, res) => {
  try {
    const users = await User.find({ role: "member" }, "name email");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// POST /api/admin/send-invite - send invitation email
router.post("/send-invite", protect, isAdmin, async (req, res) => {
  const { email } = req.body;

  if (!email) return res.status(400).json({ message: "Email is required" });

  try {
    const inviteLink = `${process.env.FRONTEND_URL}/register`;
    const message = `
      <h2>You're invited to join SyncSpace!</h2>
      <p>Click the button below to register:</p>
      <a href="${inviteLink}" style="padding:10px 20px; background:#4f46e5; color:#fff; border-radius:5px; text-decoration:none;">Join Now</a>
    `;

    await sendEmail(email, "SyncSpace Invitation", message);

    res.status(200).json({ message: `Invitation sent to ${email}` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to send invitation" });
  }
});

module.exports = router;
