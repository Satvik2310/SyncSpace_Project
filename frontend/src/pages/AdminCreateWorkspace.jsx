import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext.jsx";
import AdminNavbar from "../components/AdminNavbar.jsx";

export default function AdminCreateWorkspace() {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    memberLimit: 5,
    visibility: "private",
    category: "",
    tags: "",
    icon: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Redirect if not admin
  if (user && user.role !== "admin") {
    navigate("/");
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:8000/api/workspaces/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags.split(",").map((t) => t.trim()),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Workspace created successfully!");
        setTimeout(() => navigate("/adminlanding"), 1500);
      } else {
        setMessage(`❌ ${data.message}`);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-sans text-gray-900">
      <AdminNavbar />

      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-10 mt-24 border border-gray-200">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          🏗️ Create New Workspace
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Workspace Name */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Workspace Name
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="e.g. Development Team"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Description
            </label>
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="Brief description of workspace"
            ></textarea>
          </div>

          {/* Member Limit + Visibility */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Member Limit
              </label>
              <input
                type="number"
                name="memberLimit"
                value={formData.memberLimit}
                onChange={handleChange}
                min="1"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Visibility
              </label>
              <select
                name="visibility"
                value={formData.visibility}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              >
                <option value="private">Private</option>
                <option value="public">Public</option>
              </select>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Category
            </label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="e.g. Software Development"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Tags (comma separated)
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="e.g. react, node, ui"
            />
          </div>

          {/* Icon */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Icon (optional)
            </label>
            <input
              type="text"
              name="icon"
              value={formData.icon}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="e.g. 🚀 or image URL"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transform hover:scale-[1.02] transition-all duration-300"
          >
            {loading ? "Creating..." : "Create Workspace"}
          </button>
        </form>

        {message && (
          <p
            className={`mt-6 text-center font-semibold ${
              message.startsWith("✅")
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}
      </div>

      <footer className="text-center text-gray-600 py-6 mt-12">
        &copy; {new Date().getFullYear()} SyncSpace Admin. All rights reserved.
      </footer>
    </div>
  );
}
