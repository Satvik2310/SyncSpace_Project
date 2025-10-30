const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");

// ---------------- AUTH ROUTES ----------------

// Register & Login
router.post("/register", authController.register);
router.post("/login", authController.login);

// OAuth Routes
router.get("/google", authController.googleLogin);
router.get("/github", authController.githubLogin);
router.get("/google/callback", authController.oauthCallback);
router.get("/github/callback", authController.oauthCallback);

// ✅ Get current logged-in user
router.get("/me", protect, authController.getMe);

// ✅ Update user profile
router.put("/profile", protect, authController.updateProfile);

module.exports = router;
