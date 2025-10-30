import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import connectDB from "./config/db.js";
import uploadRoutes from "./routes/upload.js";
import commitRoutes from "./routes/commitRoutes.js";
// Import routes
import authRoutes from "./routes/auth.js";
import workspaceRoutes from "./routes/workspace.js";
import adminRoutes from "./routes/admin.js";
import messageRoutes from "./routes/message.js";
import kanbanRoutes from "./routes/kanban.js";
import notificationRoutes from "./routes/notification.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// ----------------------------
// ⚡ Socket.io Setup
// ----------------------------
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5175",
    methods: ["GET", "POST"],
  },
});

// Attach io to all routes
app.use((req, res, next) => {
  req.io = io;
  next();
});

// ----------------------------
// 🧩 Routes
// ----------------------------
app.use("/api/auth", authRoutes);
app.use("/api/workspaces", workspaceRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/kanban", kanbanRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/commits", commitRoutes);


// Default route
app.get("/", (req, res) => res.send("🚀 SyncSpace Backend Running"));

// ----------------------------
// ⚡ Socket.io Logic
// ----------------------------
const onlineUsers = {}; // { workspaceId: Set([...userIds]) }

io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  // 🧩 Join workspace
  socket.on("joinWorkspace", ({ workspaceId, userId }) => {
    if (!workspaceId || !userId) return;

    socket.join(workspaceId);
    socket.workspaceId = workspaceId;
    socket.userId = userId;

    // Add user to workspace
    if (!onlineUsers[workspaceId]) onlineUsers[workspaceId] = new Set();
    onlineUsers[workspaceId].add(userId);

    console.log(`👥 ${userId} joined workspace ${workspaceId}`);
    console.log("🟢 Online users:", Array.from(onlineUsers[workspaceId]));

    // ✅ Broadcast to all clients in the workspace
    io.to(workspaceId).emit("onlineUsers", Array.from(onlineUsers[workspaceId]));
  });

  // 💬 Chat message event
  socket.on("sendMessage", ({ workspaceId, message }) => {
    if (workspaceId && message) {
      io.to(workspaceId).emit("receiveMessage", message);
    }
  });

  // 📋 Kanban task event
  socket.on("kanban:addTask", ({ workspaceId, task }) => {
    if (workspaceId && task) {
      io.to(workspaceId).emit("kanban:taskAdded", task);
    }
  });

  // 🔔 Notification event
  socket.on("notification:send", ({ workspaceId, notification }) => {
    if (workspaceId && notification) {
      io.to(workspaceId).emit("notify:taskAssigned", notification);
    }
  });

  // 🔴 Disconnect handling
  socket.on("disconnect", () => {
    const { workspaceId, userId } = socket;

    console.log(`🔴 Disconnected: ${userId || "unknown"} (${socket.id})`);

    if (workspaceId && userId && onlineUsers[workspaceId]) {
      onlineUsers[workspaceId].delete(userId);

      // Cleanup empty workspace sets
      if (onlineUsers[workspaceId].size === 0) {
        delete onlineUsers[workspaceId];
      }

      // ✅ Broadcast updated list
      io.to(workspaceId).emit(
        "onlineUsers",
        Array.from(onlineUsers[workspaceId] || [])
      );
    }
  });
});

// ----------------------------
// 🚀 Start Server
// ----------------------------
const PORT = process.env.PORT || 8000;
server.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
