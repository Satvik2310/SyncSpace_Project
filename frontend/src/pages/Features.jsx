import React from "react";
import Navbar from "../components/Navbar"; // 🧭 Make sure path sahi hai
import { Users, KanbanSquare, FileUp, Clock } from "lucide-react"; // 🧩 Icons

export default function Features() {
  const features = [
    {
      title: "Real-time Collaboration",
      desc: "Work together with your team instantly — chat, edit, and brainstorm without missing a beat.",
      icon: <Users className="text-blue-600 w-10 h-10 mb-4" />,
    },
    {
      title: "Kanban Board",
      desc: "Organize tasks visually with intuitive drag-and-drop boards designed for productivity.",
      icon: <KanbanSquare className="text-blue-600 w-10 h-10 mb-4" />,
    },
    {
      title: "Secure File Sharing",
      desc: "Upload and manage files safely with built-in access control and encrypted storage.",
      icon: <FileUp className="text-blue-600 w-10 h-10 mb-4" />,
    },
    {
      title: "Commit History",
      desc: "Track all workspace changes in real-time and revisit past edits with version logs.",
      icon: <Clock className="text-blue-600 w-10 h-10 mb-4" />,
    },
  ];

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 px-8 py-20 text-center">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-4">
            Powerful <span className="text-blue-600">Features</span>
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            SyncSpace brings everything your team needs to collaborate, organize, and deliver efficiently — 
            all within one unified workspace.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-8 border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition-all bg-white hover:-translate-y-1"
            >
              <div className="flex flex-col items-center">
                {f.icon}
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">{f.title}</h2>
                <p className="text-gray-600 text-md">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 mb-3">
            More power. Less hassle.
          </h3>
          <p className="text-gray-600 mb-8">
            With SyncSpace, your team can manage everything — from daily stand-ups to big launches — effortlessly.
          </p>
          <a
            href="/register"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Get Started Free
          </a>
        </div>
      </section>
    </>
  );
}
