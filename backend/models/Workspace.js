const mongoose = require("mongoose");

const workspaceSchema = new mongoose.Schema(
  {
    // Basic Details
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },

    // Who created this workspace (admin reference)
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // List of members in this workspace
    members: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        role: {
          type: String,
          enum: ["owner", "admin", "member"],
          default: "member",
        },
        joinedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    // Workspace Configuration
    memberLimit: {
      type: Number,
      default: 10,
      min: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    visibility: {
      type: String,
      enum: ["private", "public"],
      default: "private",
    },

    // Optional details
    category: {
      type: String,
      default: "General",
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    icon: {
      type: String, // Optional URL for workspace icon
      default: "",
    },

    // ✅ Slate.js Editor Content
    content: {
      type: Array,
      default: [
        {
          type: "paragraph",
          children: [{ text: "" }],
        },
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Workspace", workspaceSchema);
