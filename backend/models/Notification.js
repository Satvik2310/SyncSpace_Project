const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    sender: {
      type: String, // admin name
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId, // member ObjectId
      ref: "User",
      required: true,
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
