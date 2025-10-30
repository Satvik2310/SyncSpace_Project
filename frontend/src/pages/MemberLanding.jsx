import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/UserContext.jsx";
import MemberNavbar from "../components/MemberNavbar.jsx";

const MemberLanding = () => {
  const { user } = useContext(UserContext);
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch workspaces assigned to this member
  useEffect(() => {
    const fetchWorkspaces = async () => {
      try {
        const token = localStorage.getItem("token"); // ✅ Token from login
        if (!token) {
          console.warn("⚠️ No token found in localStorage");
          setLoading(false);
          return;
        }

        const res = await fetch("http://localhost:8000/api/workspaces/member", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // ✅ Important
          },
        });

        if (!res.ok) {
          const errData = await res.json();
          console.error("❌ Failed:", errData);
          throw new Error(errData.message || "Failed to fetch workspaces");
        }

        const data = await res.json();
        setWorkspaces(data.workspaces || []);
      } catch (err) {
        console.error("❌ Error fetching member workspaces:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkspaces(); // ✅ Always run (independent of user context)
  }, []);

  // 🔹 Loading / No User State
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
        <p className="text-lg animate-pulse">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-indigo-50 to-indigo-100 text-gray-900">
      <MemberNavbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-32 pb-24">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600"></div>

        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            Welcome, {user?.displayName || user?.name || "Member"} 👋
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto mb-10">
            Manage your workspaces, track updates, and collaborate effortlessly.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <ActionButton icon="🏢" text="All Workspaces" to="/workspaces" primary />
            <ActionButton icon="👤" text="Profile" to="/memberprofile" />
            
          </div>
        </div>
      </section>

      {/* WORKSPACES SECTION */}
      <main className="relative z-10 container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-14 text-gray-800">
          🚀 Your Workspaces
        </h2>

        {loading ? (
          <p className="text-center text-gray-600">Loading workspaces...</p>
        ) : workspaces.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {workspaces.map((ws) => (
              <WorkspaceCard
                key={ws._id}
                name={ws.name}
                lastActivity={"Recently active"}
                members={ws.members?.length || 0}
                link={`/workspace/${ws._id}`}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 italic">
            You are not part of any workspace yet.
          </p>
        )}
      </main>

      {/* ACTIVITY SECTION */}
      <section className="bg-indigo-50/90 backdrop-blur-md py-16 shadow-inner">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">📋 Recent Activity</h2>
          <div className="bg-white p-8 rounded-2xl shadow-md max-w-3xl mx-auto">
            <p className="text-gray-600 italic">
              No recent activity yet — start collaborating with your team today!
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 text-white py-6 text-center text-sm mt-20 shadow-lg">
        © {new Date().getFullYear()} <span className="font-semibold">SyncSpace</span> — Empowering Collaboration.
      </footer>
    </div>
  );
};

export default MemberLanding;

/* 🔹 Workspace Card Component */
const WorkspaceCard = ({ name, lastActivity, members, link }) => (
  <Link
    to={link}
    className="group bg-white p-8 rounded-2xl shadow-md border border-gray-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
  >
    <h3 className="text-2xl font-bold text-indigo-700 mb-3 group-hover:text-indigo-800">
      {name}
    </h3>
    <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
      <span>🕒 {lastActivity}</span>
      <span>👥 {members} Members</span>
    </div>
    <p className="text-sm text-gray-600 group-hover:text-gray-800 mt-2">
      Click to open workspace →
    </p>
  </Link>
);

/* 🔹 Quick Action Button Component */
const ActionButton = ({ icon, text, to, primary }) => (
  <Link
    to={to}
    className={`flex items-center px-7 py-3 rounded-full font-semibold text-lg shadow-md transition-all hover:scale-105 ${
      primary
        ? "bg-white text-indigo-700 hover:bg-indigo-100"
        : "border-2 border-white text-white hover:bg-white hover:text-indigo-700"
    }`}
  >
    <span className="mr-2 text-2xl">{icon}</span>
    {text}
  </Link>
);
