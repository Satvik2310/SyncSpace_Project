import Notification from "../models/Notification.js";

// ✅ Create & Emit Notification
export const createNotification = async (req, res) => {
  try {
    const { workspaceId, message, sender, receiver } = req.body;

    const notification = await Notification.create({
      workspaceId,
      message,
      sender,
      receiver,
    });

    // Real-time emit
    req.io?.to(workspaceId)?.emit("newNotification", notification);

    res.status(201).json(notification);
  } catch (err) {
    console.error("❌ Error creating notification:", err);
    res.status(500).json({ error: "Failed to create notification" });
  }
};

// ✅ Get all notifications for a workspace
export const getNotifications = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const notifications = await Notification.find({ workspaceId })
      .populate("receiver", "name email")
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(notifications);
  } catch (err) {
    console.error("❌ Error fetching notifications:", err);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
};
