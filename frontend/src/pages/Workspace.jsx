import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import io from "socket.io-client";
import { createEditor, Transforms } from "slate";
import { Slate, Editable, withReact, ReactEditor } from "slate-react";
import KanbanBoard from "./KanbanBoard";
import { motion } from "framer-motion";
import {
  Users,
  Bell,
  LayoutDashboard,
  MessageCircle,
  FileUp,
  MessageSquare,
  Code2,
  Loader2,
  Save,
  Send,
} from "lucide-react";

const SOCKET_URL = "http://localhost:8000";

export default function Workspace() {
  const { id } = useParams();
  const [editor] = useState(() => withReact(createEditor()));
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("editor");
  const [saving, setSaving] = useState(false);
  const [value, setValue] = useState([
    { type: "paragraph", children: [{ text: "Start building your project..." }] },
  ]);
  const [files, setFiles] = useState([]);
  const [commits, setCommits] = useState([]);
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  const [notifications, setNotifications] = useState([]);
  const [members, setMembers] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id;
  const token = localStorage.getItem("token");
  const username = user?.name || "Guest";


  // ⚡ Socket initialization
  useEffect(() => {
    const s = io(SOCKET_URL, { transports: ["websocket"] });

    s.on("connect", () => {
      console.log("✅ Connected to socket:", s.id);
      s.emit("joinWorkspace", { workspaceId: id, userId });

    });

    s.on("newMessage", (msg) => {
      console.log("📨 Received via socket:", msg);
      setMessages((prev) => {
        const exists = prev.some(
          (m) => m._id === msg._id || m.message === msg.message
        );
        return exists ? prev : [...prev, msg];
      });
    });

    s.on("newNotification", (notif) => {
      console.log("🔔 New Notification:", notif);
      setNotifications((prev) => [notif, ...prev]);
    });

    setSocket(s);
    return () => s.disconnect();
  }, [id]);

// 🟢 Track online users in real-time
useEffect(() => {
  if (!socket) return;

  socket.on("onlineUsers", (onlineUserIds) => {
  console.log("🟢 Online users:", onlineUserIds);

  setMembers((prev) =>
    prev.map((m) => {
      const memberId = m._id || m.id || m.userId;
      return {
        ...m,
        isOnline: onlineUserIds.includes(memberId),
      };
    })
  );
});


  return () => {
    socket.off("onlineUsers");
  };
}, [socket]);



  // 🧩 Fetch workspace content
  useEffect(() => {
    const fetchWorkspace = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/workspaces/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.workspace?.content) setValue(res.data.workspace.content);
      } catch (err) {
        console.error("❌ Error fetching workspace:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchWorkspace();
  }, [id, token]);

  // 💬 Fetch chat messages
  useEffect(() => {
    const fetchMessages = async () => {
      setChatLoading(true);
      try {
        const res = await axios.get(`http://localhost:8000/api/messages/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMessages(res.data || []);
      } catch (err) {
        console.error("❌ Error fetching messages:", err);
      } finally {
        setChatLoading(false);
      }
    };
    if (activeTab === "chat") fetchMessages();
  }, [activeTab, id, token]);

  

// Fetch commits when tab is opened
useEffect(() => {
  const fetchCommits = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/commits/${id}`);
      setCommits(res.data);
    } catch (err) {
      console.error("❌ Error fetching commits:", err);
    }
  };
  if (activeTab === "commits") fetchCommits();
}, [activeTab, id]);


  // 🔔 Fetch notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/notifications/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("📬 Notifications fetched:", res.data);
        setNotifications(res.data);
      } catch (err) {
        console.error("❌ Error fetching notifications:", err);
      }
    };
    if (activeTab === "notifications") fetchNotifications();
  }, [activeTab, id, token]);

  // 👥 Fetch members automatically when tab opens
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/workspaces/${id}/members`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("👥 Members fetched:", res.data.members);
        setMembers(res.data.members || []);
      } catch (err) {
        console.error("❌ Error fetching members:", err);
      }
    };
    if (activeTab === "members") fetchMembers();
  }, [activeTab, id, token]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
  if (!socket) return;

  socket.on("file:uploaded", (file) => {
    console.log("📥 File received via socket:", file);
    setFiles((prev) => [file, ...prev]);
  });

  return () => socket.off("file:uploaded");
}, [socket]);

// Fetch files on tab open
useEffect(() => {
  const fetchFiles = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/uploads/${id}`);
      setFiles(res.data);
    } catch (err) {
      console.error("❌ Error fetching files:", err);
    }
  };
  if (activeTab === "files") fetchFiles();
}, [activeTab, id]);

  // ✉️ Send message
  const handleSendMessage = async () => {
    if (!newMsg.trim()) return;
    const msgData = {
      workspaceId: id,
      content: [{ type: "paragraph", children: [{ text: newMsg }] }],
    };

    try {
      const res = await axios.post(`http://localhost:8000/api/messages`, msgData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const savedMessage = {
        ...res.data,
        sender: { name: username },
        message: newMsg,
      };

      socket?.emit("sendMessage", { workspaceId: id, message: savedMessage });
      setMessages((prev) => [...prev, savedMessage]);
      setNewMsg("");
    } catch (err) {
      console.error("❌ Error sending message:", err);
    }
  };

  // 💾 Save editor content
  const handleSave = async () => {
    try {
      setSaving(true);

      const cleanedValue = value.map((node) => {
        if (node.type === "paragraph" && node.children?.length) {
          const textOnly = node.children.map((c) => ({
            ...c,
            text: c.text.replace(/\(edited by.*?\)/g, "").trim(),
          }));
          return { ...node, children: textOnly };
        }
        return node;
      });

      const nonEmpty = cleanedValue.filter((n) =>
        n.children.some((c) => c.text.trim() !== "")
      );

      if (nonEmpty.length === 0) {
        await axios.put(
          `http://localhost:8000/api/workspaces/${id}/content`,
          { content: [{ type: "paragraph", children: [{ text: "" }] }] },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setValue([{ type: "paragraph", children: [{ text: "" }] }]);
        alert("🧹 Workspace cleared!");
        return;
      }

      const last = nonEmpty[nonEmpty.length - 1];
      const lastChild = last.children[last.children.length - 1];
      lastChild.text = `${lastChild.text}  (edited by ${username})`;

      cleanedValue.push({
        type: "paragraph",
        children: [{ text: "" }],
      });

      await axios.put(
        `http://localhost:8000/api/workspaces/${id}/content`,
        { content: cleanedValue },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setValue(cleanedValue);
      alert("✅ Workspace saved successfully!");
    } catch (err) {
      console.error("❌ Error saving:", err);
    } finally {
      setSaving(false);
    }
  };

  // 🧱 Editor Rendering (same as before)
  const renderElement = useCallback(
    ({ attributes, children, element }) => {
      const index = value.findIndex((node) => node === element) + 1;
      return (
        <div
          {...attributes}
          className="flex items-start gap-3 px-2 py-1 hover:bg-gray-50 rounded-md"
        >
          <span className="text-gray-400 font-mono text-sm w-6 text-right select-none">
            {index}
          </span>
          <div className="flex-1 text-gray-800 whitespace-pre-wrap">{children}</div>
        </div>
      );
    },
    [value]
  );

  const renderLeaf = useCallback(({ attributes, children, leaf }) => {
    if (leaf.text.includes("(edited by")) {
      const [main, edited] = leaf.text.split("(edited by");
      return (
        <span {...attributes}>
          {main}
          <span
            contentEditable={false}
            className="text-xs italic text-gray-500 select-none ml-1"
          >
            (edited by {edited.replace(")", "").trim()})
          </span>
        </span>
      );
    }
    return <span {...attributes}>{children}</span>;
  }, []);

  // 📚 Tabs
  const tabs = [
    { id: "editor", name: "Project Editor", icon: <Code2 size={18} /> },
    { id: "members", name: "Members", icon: <Users size={18} /> },
    { id: "notifications", name: "Notifications", icon: <Bell size={18} /> },
    { id: "kanban", name: "Kanban Board", icon: <LayoutDashboard size={18} /> },
    { id: "chat", name: "Chats", icon: <MessageCircle size={18} /> },
    { id: "files", name: "Uploaded Files", icon: <FileUp size={18} /> },
    { id: "commits", name: "Commits", icon: <MessageSquare size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-gray-900">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="w-64 bg-white/70 backdrop-blur-md border-r border-gray-200 p-5 flex flex-col shadow-xl"
      >
        <h2 className="text-2xl font-extrabold mb-8 text-center bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          SyncSpace
        </h2>

        <nav className="flex-1 space-y-2">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 w-full px-3 py-2 rounded-xl transition-all duration-200 text-sm font-medium ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              {tab.icon}
              {tab.name}
            </motion.button>
          ))}
        </nav>

        <div className="mt-auto text-xs text-gray-500 text-center border-t pt-3">
          © 2025 SyncSpace
        </div>
      </motion.aside>

      {/* Main */}
      <motion.main
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1 flex flex-col"
      >
        <header className="flex items-center justify-between px-8 py-4 border-b bg-white/80 backdrop-blur-lg">
          <h1 className="text-lg font-semibold">
            Workspace #{id?.slice(0, 6) || "unknown"}
          </h1>

          {activeTab === "editor" && (
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
            >
              {saving ? (
                <>
                  <Loader2 className="animate-spin w-4 h-4" /> Saving...
                </>
              ) : (
                <>
                  <Save size={18} /> Save
                </>
              )}
            </button>
          )}
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <Loader2 className="animate-spin w-8 h-8 mb-3 text-indigo-500" />
              <p>Loading workspace...</p>
            </div>
          ) : (
            <>
              {/* 🧩 Editor */}
              {activeTab === "editor" && (
                <Slate editor={editor} initialValue={value} onChange={setValue}>
                  <Editable
                    renderElement={renderElement}
                    renderLeaf={renderLeaf}
                    className="bg-white rounded-2xl shadow-lg p-6 min-h-[70vh] border border-gray-200 font-mono text-base focus:outline-none"
                    placeholder="Type your project notes..."
                  />
                </Slate>
              )}

{/* 👥 Members Tab */}
{activeTab === "members" && (
  <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 h-[70vh] overflow-y-auto">
    <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center justify-between">
      Members
      <span className="text-sm text-gray-500">
        🟢 {members.filter((m) => m.isOnline).length} online
      </span>
    </h2>

    {members.length === 0 ? (
      <p className="text-gray-400 text-center mt-10">No members found</p>
    ) : (
      members.map((m, i) => (
        <div
          key={i}
          className="p-3 border-b border-gray-100 hover:bg-gray-50 rounded-lg transition flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-3 h-3 rounded-full ${
                m.isOnline ? "bg-green-500" : "bg-gray-300"
              }`}
            ></div>
            <div>
              <p className="text-sm font-semibold text-gray-800">{m.name}</p>
              <p className="text-xs text-gray-500">{m.email}</p>
              <p className="text-xs text-indigo-600">{m.role}</p>
            </div>
          </div>
        </div>
      ))
    )}
  </div>
)}




              {/* 🔔 Notifications */}
              {activeTab === "notifications" && (
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 h-[70vh] overflow-y-auto">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">
                    Notifications
                  </h2>
                  {notifications.length === 0 ? (
                    <p className="text-gray-400 text-center mt-10">
                      No notifications yet
                    </p>
                  ) : (
                    notifications.map((n, i) => (
                      <div
                        key={i}
                        className="p-3 border-b border-gray-100 hover:bg-gray-50 rounded-lg transition"
                      >
                        <p className="text-sm">
                          <strong className="text-indigo-600">
                            {n.sender}
                          </strong>{" "}
                          assigned a task to{" "}
                          <strong className="text-purple-600">
                            {n.receiver?.name || "member"}
                          </strong>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(n.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* 💬 Chat */}
              {activeTab === "chat" && (
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 h-[70vh] flex flex-col">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">
                    Team Chat
                  </h2>

                  {chatLoading ? (
                    <div className="flex items-center justify-center flex-1 text-gray-500">
                      <Loader2 className="animate-spin w-6 h-6 mr-2 text-indigo-500" />
                      Loading messages...
                    </div>
                  ) : (
                    <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                      {messages.length === 0 ? (
                        <p className="text-gray-400 text-center mt-20">
                          No messages yet. Start the conversation!
                        </p>
                      ) : (
                        messages.map((msg, i) => (
                          <div
                            key={i}
                            className={`flex ${
                              msg.sender?.name === username
                                ? "justify-end"
                                : "justify-start"
                            }`}
                          >
                            <div
                              className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl shadow ${
                                msg.sender?.name === username
                                  ? "bg-indigo-500 text-white rounded-br-none"
                                  : "bg-gray-100 text-gray-800 rounded-bl-none"
                              }`}
                            >
                              <p className="text-sm font-semibold mb-1">
                                {msg.sender?.name || "Unknown"}
                              </p>
                              <p>
                                {msg.message ||
                                  msg.content?.[0]?.children?.[0]?.text}
                              </p>
                              <p className="text-[10px] text-gray-400 mt-1">
                                {new Date(msg.createdAt).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                      <div ref={chatEndRef} />
                    </div>
                  )}

                  <div className="flex gap-2 mt-auto">
                    <input
                      type="text"
                      value={newMsg}
                      onChange={(e) => setNewMsg(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleSendMessage()
                      }
                      placeholder="Type a message..."
                      className="flex-1 border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-4 py-2 flex items-center gap-2 transition"
                    >
                      <Send size={16} />
                      Send
                    </button>
                  </div>
                </div>
              )}

              {/* 🧩 Kanban */}
              {activeTab === "kanban" && (
                <KanbanBoard workspaceId={id} token={token} socket={socket} />
              )}

{activeTab === "files" && (
  <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 h-[70vh] flex flex-col">
    <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center justify-between">
      Uploaded Files
      <label className="cursor-pointer bg-indigo-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-indigo-700 transition">
        Upload
        <input
          type="file"
          hidden
          onChange={async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append("file", file);
            formData.append("userId", userId);      // ✅ backend expects this
            formData.append("userName", username);  // ✅ backend expects this

            try {
              const res = await axios.post(
                `http://localhost:8000/api/uploads/${id}`,
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
              );

              console.log("📤 File uploaded:", res.data);
              setFiles((prev) => [res.data.file, ...prev]); // ✅ add immediately
            } catch (err) {
              console.error("❌ Upload failed:", err);
            }
          }}
        />
      </label>
    </h2>

    <div className="flex-1 overflow-y-auto space-y-3">
      {files.length === 0 ? (
        <p className="text-gray-400 text-center mt-20">No files uploaded yet.</p>
      ) : (
        files.map((f, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-3 border-b border-gray-100 hover:bg-gray-50 rounded-lg"
          >
            <div>
              <p className="text-sm font-semibold text-indigo-600">{f.filename}</p>
              <p className="text-xs text-gray-500">
                Uploaded by <span className="font-medium text-indigo-500">{f.uploaderName}</span>{" "}
                on {new Date(f.uploadedAt).toLocaleString()}
              </p>
            </div>
            <a
              href={f.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
            >
              View
            </a>
          </div>
        ))
      )}
    </div>
  </div>
)}

{activeTab === "commits" && (
  <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 h-[70vh] overflow-y-auto">
    <h2 className="text-xl font-semibold mb-4 text-gray-800">Commit History</h2>

    {loading ? (
      <p>Loading...</p>
    ) : (
      <div className="space-y-3">
        {commits.length === 0 ? (
          <p className="text-gray-400 text-center mt-20">No commits yet.</p>
        ) : (
          commits.map((c, i) => (
            <div
              key={i}
              className="p-3 border-b border-gray-100 hover:bg-gray-50 rounded-lg transition"
            >
              <p className="text-sm text-gray-800">
                <span className="font-semibold text-indigo-600">{c.userName}</span> 
                {" "}performed <span className="text-purple-600">{c.action}</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">{c.details}</p>
              <p className="text-xs text-gray-400 mt-1">
                {c.timestamp ? new Date(c.timestamp).toLocaleString() : "—"}
              </p>
            </div>
          ))
        )}
      </div>
    )}
  </div>
)}



            </>
          )}
        </div>
      </motion.main>
    </div>
  );
}
