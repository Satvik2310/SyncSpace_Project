import React from "react";
import Navbar from "../components/Navbar"; // 🧭 Make sure this path is correct
import { Slack, Github, FileText, NotebookPen } from "lucide-react"; // 🧩 Icons from lucide-react

export default function Integration() {
  const tools = [
    {
      name: "Slack",
      desc: "Stay in sync with your team using instant updates and workspace notifications.",
      icon: <Slack className="w-12 h-12 text-blue-600 mb-4" />,
    },
    {
      name: "Google Drive",
      desc: "Access and share your files directly from your workspace — no switching tabs.",
      icon: <FileText className="w-12 h-12 text-blue-600 mb-4" />,
    },
    {
      name: "GitHub",
      desc: "Manage code, track issues, and push commits right from your SyncSpace dashboard.",
      icon: <Github className="w-12 h-12 text-blue-600 mb-4" />,
    },
    {
      name: "Notion",
      desc: "Organize notes and documentation seamlessly alongside your workspace data.",
      icon: <NotebookPen className="w-12 h-12 text-blue-600 mb-4" />,
    },
  ];

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 text-center py-20 px-6">
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-6">
            Seamless <span className="text-blue-600">Integrations</span>
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            SyncSpace connects with your favorite productivity tools, ensuring your workflow stays smooth and unified.
          </p>
        </div>

        {/* Integration Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {tools.map((tool, i) => (
            <div
              key={i}
              className="p-8 bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center"
            >
              {tool.icon}
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">{tool.name}</h2>
              <p className="text-gray-600 text-md">{tool.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Connect everything you love with SyncSpace
          </h3>
          <p className="text-gray-600 mb-8">
            Streamline your workflow — bring your tools, teams, and ideas together in one place.
          </p>
          <a
            href="/register"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Get Started for Free
          </a>
        </div>
      </section>
    </>
  );
}
