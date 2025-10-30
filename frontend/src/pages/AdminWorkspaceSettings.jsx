import React, { useEffect, useState, useContext } from "react";
import { UserContext } from "../context/UserContext.jsx";
import AdminNavbar from "../components/AdminNavbar.jsx";

export default function AdminWorkspaceSettings() {
  const { user } = useContext(UserContext);
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [editId, setEditId] = useState(null); // <-- current workspace being edited
  const [editData, setEditData] = useState({
    name: "",
    description: "",
    memberLimit: "",
    visibility: "",
  });

  // ✅ Fetch all workspaces
  useEffect(() => {
    const fetchWorkspaces = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/workspaces/all", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        const data = await res.json();
        if (res.ok) setWorkspaces(data.workspaces);
        else setMessage(data.message || "Failed to fetch workspaces");
      } catch (err) {
        console.error(err);
        setMessage("Error fetching workspaces");
      } finally {
        setLoading(false);
      }
    };
    fetchWorkspaces();
  }, []);

  // ✅ Delete workspace
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this workspace?")) return;
    try {
      const res = await fetch(`http://localhost:8000/api/workspaces/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await res.json();
      if (res.ok) {
        setWorkspaces(workspaces.filter((w) => w._id !== id));
        setMessage("✅ Workspace deleted successfully");
      } else setMessage(`❌ ${data.message}`);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to delete workspace");
    }
  };

  // ✅ Add member
  const handleAddMember = async (workspaceId) => {
    if (!newMemberEmail.trim()) return alert("Enter member email first!");
    try {
      const res = await fetch("http://localhost:8000/api/workspaces/add-member", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ workspaceId, userEmail: newMemberEmail }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Member added successfully!");
        setNewMemberEmail("");
      } else setMessage(`❌ ${data.message}`);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add member");
    }
  };

  // ✅ Edit workspace mode enable
  const startEdit = (workspace) => {
    setEditId(workspace._id);
    setEditData({
      name: workspace.name,
      description: workspace.description,
      memberLimit: workspace.memberLimit,
      visibility: workspace.visibility,
    });
  };

  // ✅ Save edited workspace
  const handleEditSave = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/api/workspaces/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(editData),
      });
      const data = await res.json();

      if (res.ok) {
        setWorkspaces(
          workspaces.map((w) =>
            w._id === id ? { ...w, ...editData } : w
          )
        );
        setMessage("✅ Workspace updated successfully!");
        setEditId(null);
      } else {
        setMessage(`❌ ${data.message}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to update workspace");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-lg font-semibold animate-pulse">
          Loading workspaces...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
      <AdminNavbar />

      <div className="max-w-6xl mx-auto mt-24 bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          ⚙️ Workspace Settings
        </h1>

        {message && (
          <p
            className={`text-center font-semibold mb-6 ${
              message.startsWith("✅") ? "text-green-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}

        {workspaces.length === 0 ? (
          <p className="text-center text-gray-600">No workspaces found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {workspaces.map((ws) => (
              <div
                key={ws._id}
                className="border border-gray-200 rounded-2xl shadow-md p-6 bg-white hover:shadow-xl transition-all duration-300"
              >
                {/* EDIT MODE */}
                {editId === ws._id ? (
                  <>
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({ ...editData, name: e.target.value })
                      }
                      placeholder="Workspace Name"
                      className="w-full border rounded-lg p-2 mb-2"
                    />
                    <textarea
                      value={editData.description}
                      onChange={(e) =>
                        setEditData({ ...editData, description: e.target.value })
                      }
                      placeholder="Description"
                      className="w-full border rounded-lg p-2 mb-2"
                    />
                    <input
                      type="number"
                      value={editData.memberLimit}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          memberLimit: e.target.value,
                        })
                      }
                      placeholder="Member Limit"
                      className="w-full border rounded-lg p-2 mb-2"
                    />
                    <select
                      value={editData.visibility}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          visibility: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg p-2 mb-3"
                    >
                      <option value="public">Public</option>
                      <option value="private">Private</option>
                    </select>

                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => setEditId(null)}
                        className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleEditSave(ws._id)}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                      >
                        💾 Save
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between items-center mb-3">
                      <h2 className="text-2xl font-bold text-indigo-700">
                        {ws.name}
                      </h2>
                      <div className="flex gap-3">
                        <button
                          onClick={() => startEdit(ws)}
                          className="text-blue-500 hover:text-blue-700 font-semibold"
                        >
                          📝 Edit
                        </button>
                        <button
                          onClick={() => handleDelete(ws._id)}
                          className="text-red-500 hover:text-red-700 font-semibold"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-2">
                      {ws.description || "No description"}
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      👥 {ws.members.length}/{ws.memberLimit} Members | Visibility:{" "}
                      <span className="font-semibold">{ws.visibility}</span>
                    </p>

                    {/* Members */}
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <h3 className="font-semibold text-gray-700 mb-2">
                        Members:
                      </h3>
                      {ws.members.length === 0 ? (
                        <p className="text-gray-500 text-sm">No members yet</p>
                      ) : (
                        <ul className="space-y-1">
                          {ws.members.map((m, i) => (
                            <li key={i} className="text-sm text-gray-700">
                              {m.user?.name || "Unknown"} — {m.role}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Add Member */}
                    <div className="flex items-center gap-2 mt-2">
                      <input
                        type="email"
                        placeholder="Member email"
                        value={newMemberEmail}
                        onChange={(e) => setNewMemberEmail(e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                      />
                      <button
                        onClick={() => handleAddMember(ws._id)}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                      >
                        ➕ Add
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="text-center text-gray-600 py-6 mt-12">
        &copy; {new Date().getFullYear()} SyncSpace Admin. All rights reserved.
      </footer>
    </div>
  );
}
