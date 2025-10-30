import React from "react";
import Navbar from "../components/Navbar"; // 🔹 Make sure path sahi ho

export default function About() {
  return (
    <>
      {/* Navbar at the top */}
      <Navbar />

      {/* About Section */}
      <section className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex flex-col items-center justify-center px-8 py-20 text-center">
        {/* Heading */}
        <h1 className="text-6xl font-extrabold text-gray-900 mb-8">
          About <span className="text-blue-600">SyncSpace</span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-700 max-w-4xl leading-relaxed mb-12">
          SyncSpace is your team’s all-in-one collaboration hub — bringing together communication, 
          project tracking, file sharing, and real-time collaboration. Whether you’re managing a 
          startup, an enterprise project, or a creative team, SyncSpace keeps everyone connected 
          and in sync, from brainstorming to delivery.
        </p>

        {/* 3 Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full mt-4">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-all p-8">
            <h2 className="text-2xl font-semibold text-blue-600 mb-3">Team Collaboration</h2>
            <p className="text-gray-600">
              Work seamlessly with teammates through real-time updates, discussions, and shared workspaces.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-all p-8">
            <h2 className="text-2xl font-semibold text-blue-600 mb-3">Task Management</h2>
            <p className="text-gray-600">
              Organize and prioritize your work with structured Kanban boards, deadlines, and smart reminders.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-all p-8">
            <h2 className="text-2xl font-semibold text-blue-600 mb-3">Secure File Sharing</h2>
            <p className="text-gray-600">
              Share important files and documents with confidence — everything stays secure within your workspace.
            </p>
          </div>
        </div>

        {/* Bottom tagline */}
        <p className="text-gray-500 text-md mt-16 italic">
          “Sync smarter, work faster, grow together.”
        </p>
      </section>
    </>
  );
}
