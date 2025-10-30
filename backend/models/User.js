const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String},
  role: { type: String, enum: ["admin", "member"], default: "member" },

  // --- New Profile Fields ---
  profileImage: { type: String }, // URL of profile image
  mobile: { type: String },
  gender: {
  type: String,
  enum: ["male", "female", "other"],
  },
  dob: { type: Date },
  country: { type: String },
  state: { type: String },
  city: { type: String },
  bio: { type: String },
  skills: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
