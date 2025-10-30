const Workspace = require("../models/Workspace");
const User = require("../models/User");

// ✅ Create new workspace (Admin only)
exports.createWorkspace = async (req, res) => {
  try {
    const { name, description, memberLimit, visibility, category, tags, icon } = req.body;
    const user = req.user; // from authMiddleware (logged-in user)

    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    if (!name) {
      return res.status(400).json({ message: "Workspace name is required." });
    }

    // Check if workspace with same name exists
    const existing = await Workspace.findOne({ name });
    if (existing) {
      return res.status(400).json({ message: "Workspace name already exists." });
    }

    const workspace = await Workspace.create({
      name,
      description,
      memberLimit,
      visibility,
      category,
      tags,
      icon,
      createdBy: user._id,
      members: [
        {
          user: user._id,
          role: "owner",
        },
      ],
    });

    res.status(201).json({
      success: true,
      message: "Workspace created successfully!",
      workspace,
    });
  } catch (err) {
    console.error("❌ Error creating workspace:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Get all workspaces (Admin only)
exports.getAllWorkspaces = async (req, res) => {
  try {
    const user = req.user;

    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const workspaces = await Workspace.find()
      .populate("createdBy", "name email role")
      .populate("members.user", "name email role");

    res.status(200).json({ success: true, workspaces });
  } catch (err) {
    console.error("❌ Error fetching workspaces:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Add member to a workspace
exports.addMember = async (req, res) => {
  try {
    const { workspaceId, userEmail } = req.body;
    const admin = req.user;

    if (!admin || admin.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const workspace = await Workspace.findById(workspaceId);
    if (!workspace) return res.status(404).json({ message: "Workspace not found" });

    // Check member limit
    if (workspace.members.length >= workspace.memberLimit) {
      return res.status(400).json({ message: "Member limit reached" });
    }

    const user = await User.findOne({ email: userEmail });
    if (!user) return res.status(404).json({ message: "User not found" });

    const alreadyMember = workspace.members.some(
      (m) => m.user.toString() === user._id.toString()
    );
    if (alreadyMember)
      return res.status(400).json({ message: "User already in workspace" });

    workspace.members.push({ user: user._id, role: "member" });
    await workspace.save();

    res.status(200).json({ success: true, message: "Member added successfully", workspace });
  } catch (err) {
    console.error("❌ Error adding member:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Delete a workspace
exports.deleteWorkspace = async (req, res) => {
  try {
    const { id } = req.params;
    const admin = req.user;

    if (!admin || admin.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const workspace = await Workspace.findByIdAndDelete(id);
    if (!workspace) return res.status(404).json({ message: "Workspace not found" });

    res.status(200).json({ success: true, message: "Workspace deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting workspace:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Update workspace (Admin only)
exports.updateWorkspace = async (req, res) => {
  try {
    const admin = req.user;
    const { id } = req.params;
    const updates = req.body;

    if (!admin || admin.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const workspace = await Workspace.findById(id);
    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    // Update fields dynamically
    Object.keys(updates).forEach((key) => {
      workspace[key] = updates[key];
    });

    await workspace.save();

    res.status(200).json({
      success: true,
      message: "Workspace updated successfully!",
      workspace,
    });
  } catch (err) {
    console.error("❌ Error updating workspace:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Get workspaces of a specific user (for members)
exports.getUserWorkspaces = async (req, res) => {
  try {
    const user = req.user;

    const workspaces = await Workspace.find({
      "members.user": user._id,
    })
      .populate("createdBy", "name email")
      .populate("members.user", "name email role");

    res.status(200).json({
      success: true,
      workspaces,
    });
  } catch (err) {
    console.error("❌ Error fetching user workspaces:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getWorkspaceById = async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("members.user", "name email role");

    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    console.log("✅ Workspace fetched successfully:", workspace._id);
    res.status(200).json({ success: true, workspace });
  } catch (err) {
    console.error("❌ Error fetching workspace:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Get all members of a specific workspace
exports.getWorkspaceMembers = async (req, res) => {
  try {
    const { id } = req.params;

    const workspace = await Workspace.findById(id).populate(
      "members.user",
      "name email role"
    );

    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    res.status(200).json({
      success: true,
      members: workspace.members.map((m) => ({
        id: m.user._id,
        name: m.user.name,
        email: m.user.email,
        role: m.role,
      })),
    });
  } catch (err) {
    console.error("❌ Error fetching workspace members:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Save or update workspace editor content (Fixed + Multi-user edits preserved)
exports.saveWorkspaceContent = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const user = req.user;

    if (!content || !Array.isArray(content)) {
      return res.status(400).json({ message: "Invalid content format" });
    }

    const workspace = await Workspace.findById(id);
    if (!workspace) return res.status(404).json({ message: "Workspace not found" });

    const isMember = workspace.members.some(
      (m) => m.user.toString() === user._id.toString()
    );
    if (!isMember && user.role !== "admin") {
      return res.status(403).json({
        message: "Access denied. You are not a member of this workspace.",
      });
    }

    // 🔹 Agar workspace empty hai (pure blank), to edited tag bilkul mat lagao
    const hasNonEmptyText = content.some((node) =>
      node.children?.some((child) => child.text.trim() !== "")
    );

    if (!hasNonEmptyText) {
      workspace.content = [{ type: "paragraph", children: [{ text: "" }] }];
      await workspace.save();
      return res.status(200).json({
        success: true,
        message: "🧹 Workspace cleared successfully",
        workspace,
      });
    }

    // 🔹 Clean previous edited tags but preserve old edits
    const cleanedContent = content.map((node) => {
      if (node.type === "paragraph") {
        const newChildren = node.children.map((child) => ({
          ...child,
          text: child.text.replace(/\s*\(edited by.*?\)\s*/g, ""), // old tag removed temporarily
        }));
        return { ...node, children: newChildren };
      }
      return node;
    });

    // 🔹 Find last non-empty paragraph
    const lastNonEmptyIndex = [...cleanedContent]
      .reverse()
      .findIndex((n) => n.children.some((c) => c.text.trim() !== ""));
    const targetIndex =
      lastNonEmptyIndex >= 0
        ? cleanedContent.length - 1 - lastNonEmptyIndex
        : null;

    if (targetIndex !== null) {
      const node = cleanedContent[targetIndex];
      const lastChildIdx = node.children.length - 1;

      // 🧩 Preserve previous edited users from old workspace
      const prevContent = workspace.content || [];
      const prevText =
        prevContent[targetIndex]?.children?.[lastChildIdx]?.text || "";
      const prevEdits = [
        ...new Set(
          (prevText.match(/\(edited by.*?\)/g) || []).map((t) =>
            t.trim()
          )
        ),
      ];

      const newEdit = `(edited by ${user.name || "Unknown"} - ${
        user.role || "user"
      })`;

      // Agar already same user ka edit nahi hai to append karo
      if (!prevEdits.includes(newEdit)) prevEdits.push(newEdit);

      const combinedEditText = " " + prevEdits.join(", ");
      node.children[lastChildIdx].text += combinedEditText;
    }

    workspace.content = cleanedContent;
    await workspace.save();

    res.status(200).json({
      success: true,
      message: "Workspace content saved successfully with all edit history!",
      workspace,
    });
  } catch (err) {
    console.error("❌ Error saving workspace content:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};