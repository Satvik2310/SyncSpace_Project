import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { UserContext } from "../context/UserContext";
import AdminNavbar from "../components/AdminNavbar";
import { Link } from "react-router-dom";

export default function AdminWorkspaces() {
  const { user, token } = useContext(UserContext); // 👈 token bhi le liya
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkspaces = async () => {
      try {
        console.log("🔑 Sending token:", token); // debug
        const res = await axios.get("http://localhost:8000/api/workspaces/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setWorkspaces(res.data.workspaces || []);
      } catch (err) {
        console.error("❌ Error fetching workspaces:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user && token) fetchWorkspaces(); // ✅ dono ready hone par hi call
  }, [user, token]);

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-700">
        Loading user...
      </div>
    );

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full animate-pulse bg-blue-500"></div>
          <div className="w-4 h-4 rounded-full animate-pulse bg-blue-500 delay-75"></div>
          <div className="w-4 h-4 rounded-full animate-pulse bg-blue-500 delay-150"></div>
          <p className="text-xl text-gray-700 ml-3">Loading Workspaces...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <AdminNavbar />
      <div className="container mx-auto px-6 py-24 pt-32">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
          All Workspaces
        </h1>

        {workspaces.length === 0 ? (
          <div className="text-center bg-white p-10 rounded-xl shadow-md">
            <p className="text-gray-600 text-lg">
              No workspaces found. Create one to get started!
            </p>
            <Link
              to="/admin-create-workspace"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              + Create Workspace
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workspaces.map((ws) => (
              <div
                key={ws._id}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition transform hover:-translate-y-1"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {ws.name}
                </h2>
                <p className="text-gray-600 mb-4">
                  {ws.description || "No description provided."}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  Members: {ws.members?.length || 0}
                </p>
                <Link
                  to={`/workspace/${ws._id}`}
                  className="inline-block mt-auto bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
                >
                  Open Workspace →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
