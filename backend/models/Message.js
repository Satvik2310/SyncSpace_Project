const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    // Reference to the workspace where the message was sent
    workspace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
    },

    // Reference to the user who sent the message
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Message content (can store plain text or Slate.js structured content)
    content: {
      type: Array, // for Slate.js compatibility
      default: [
        {
          type: "paragraph",
          children: [{ text: "" }],
        },
      ],
    },

    // Optional: For better chat UX (e.g. mention system, pinned messages)
    type: {
      type: String,
      enum: ["text", "image", "file", "system"],
      default: "text",
    },

    fileUrl: {
      type: String, // if message includes a file or image
      default: "",
    },

    // Optional tagging for future features (like threads)
    parentMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
      default: null,
    },

    // Status flags
    isEdited: {
      type: Boolean,
      default: false,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);
