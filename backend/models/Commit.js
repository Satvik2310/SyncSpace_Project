import mongoose from "mongoose";

const commitSchema = new mongoose.Schema({
  workspaceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Workspace",
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  action: {
    type: String, // e.g. "uploaded a file", "created a task"
    required: true,
  },
  details: {
    type: String, // e.g. "design.pdf"
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Commit", commitSchema);
