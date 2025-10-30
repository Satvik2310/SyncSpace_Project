const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const crypto = require("crypto");

// Helper: Generate JWT
const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// ---------------- REGISTER ----------------
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "member",
    });

    const token = generateToken(user);
    const safeUser = await User.findById(user._id).select("-password");

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: safeUser,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ---------------- LOGIN ----------------
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });
    if (!user.password)
      return res.status(400).json({ message: "Use OAuth login" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user);

    // ✅ Return full updated user details except password
    const updatedUser = await User.findById(user._id).select("-password");

    res.json({
      message: "Login successful",
      token,
      user: updatedUser,
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- OAUTH: GOOGLE / GITHUB ----------------
exports.googleLogin = (req, res) => {
  const redirect_uri = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${
    process.env.GOOGLE_CLIENT_ID
  }&redirect_uri=${
    process.env.GOOGLE_REDIRECT_URI
  }&response_type=code&scope=email%20profile`;
  res.redirect(redirect_uri);
};

exports.githubLogin = (req, res) => {
  const redirect_uri = `https://github.com/login/oauth/authorize?client_id=${
    process.env.GITHUB_CLIENT_ID
  }&redirect_uri=${
    process.env.GITHUB_REDIRECT_URI
  }&scope=user:email`;
  res.redirect(redirect_uri);
};

exports.oauthCallback = async (req, res) => {
  const { code } = req.query;
  try {
    let userData;

    if (req.path.includes("google")) {
      const tokenRes = await axios.post("https://oauth2.googleapis.com/token", {
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI,
        grant_type: "authorization_code",
      });

      const accessToken = tokenRes.data.access_token;
      const userInfo = await axios.get(
        `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${accessToken}`
      );
      userData = userInfo.data;
    } else if (req.path.includes("github")) {
      const tokenRes = await axios.post(
        "https://github.com/login/oauth/access_token",
        {
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
        },
        { headers: { Accept: "application/json" } }
      );

      const accessToken = tokenRes.data.access_token;
      const userInfo = await axios.get("https://api.github.com/user", {
        headers: { Authorization: `token ${accessToken}` },
      });

      const emailRes = await axios.get("https://api.github.com/user/emails", {
        headers: { Authorization: `token ${accessToken}` },
      });

      const primaryEmail =
        emailRes.data.find((e) => e.primary)?.email || userInfo.data.login;

      userData = {
        name: userInfo.data.name || userInfo.data.login,
        email: primaryEmail,
      };
    }

    let user = await User.findOne({ email: userData.email });
    if (!user) {
      user = await User.create({
        name: userData.name,
        email: userData.email,
        password: "",
        role: "member",
      });
    }

    const token = generateToken(user);
    res.redirect(
      `${process.env.FRONTEND_URL}/login?token=${token}&role=${user.role}`
    );
  } catch (err) {
    console.error("OAuth Error:", err.response?.data || err.message);
    res.redirect(`${process.env.FRONTEND_URL}/login?error=OAuthFailed`);
  }
};

// ---------------- UPDATE PROFILE ----------------
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      name,
      mobile,
      gender,
      dob,
      country,
      state,
      city,
      bio,
      skills,
    } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { name, mobile, gender, dob, country, state, city, bio, skills },
      { new: true, runValidators: true }
    ).select("-password");

    res.json({
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Profile Update Error:", err);
    res.status(500).json({ message: "Failed to update profile" });
  }
};

// ---------------- GET LOGGED-IN USER ----------------
exports.getMe = async (req, res) => {
  try {
    console.log("🧩 getMe called — req.user:", req.user); // 👈 Debug log
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (err) {
    console.error("GetMe Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
