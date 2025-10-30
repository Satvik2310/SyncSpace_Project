import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { FaTasks, FaComments, FaFileAlt, FaUsers, FaBell, FaRocket, FaClock, FaFolderOpen, FaPaperPlane, FaFile } from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-32 bg-gradient-to-tr from-blue-50 via-white to-indigo-50 overflow-hidden">

        {/* Left: Headline + Text */}
        <div className="md:w-1/2 text-center md:text-left z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight text-gray-900">
            Centralize Your <span className="text-blue-600">Team</span> Workflow <br />
            <span className="text-indigo-500">with SyncSpace</span> 🚀
          </h1>
          <p className="mb-8 text-gray-700 text-lg">
            Manage tasks, chat, collaborate on docs, and track files — all in a **single interactive workspace** designed to boost productivity.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <Link className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 hover:shadow-lg transition transform" to="/login">
              Login
            </Link>
            <Link className="bg-white text-blue-600 border border-blue-500 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 hover:scale-105 transition transform" to="/register">
              Register
            </Link>
          </div>
        </div>

        {/* Right: Platform Overview Card */}
        <div className="md:w-1/2 mt-12 md:mt-0 relative flex justify-center">
          <div className="w-96 bg-white rounded-3xl shadow-2xl flex flex-col p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-gray-700">SyncSpace Preview</span>
              <span className="text-sm text-gray-400">Live</span>
            </div>

            {/* Mini Dashboard */}
            <div className="flex-1 space-y-3">
              <div className="bg-blue-50 p-3 rounded-lg flex items-center gap-2">
                <FaFolderOpen className="text-blue-500" /> <span className="font-semibold text-gray-700">Projects: 3</span>
              </div>
              <div className="bg-green-50 p-3 rounded-lg flex items-center gap-2">
                <FaTasks className="text-green-500" /> <span className="font-semibold text-gray-700">Active Tasks: 12</span>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg flex items-center gap-2">
                <FaFile className="text-purple-500" /> <span className="font-semibold text-gray-700">Docs: 7</span>
              </div>
              <div className="bg-yellow-50 p-3 rounded-lg flex items-center gap-2">
                <FaPaperPlane className="text-yellow-500" /> <span className="font-semibold text-gray-700">Unread Messages: 5</span>
              </div>
              <div className="bg-pink-50 p-3 rounded-lg flex items-center gap-2">
                <FaFileAlt className="text-pink-500" /> <span className="font-semibold text-gray-700">Files Shared: 20</span>
              </div>
            </div>

            <div className="mt-4 text-center text-sm text-gray-500">
              All-in-one workspace preview
            </div>
          </div>

          {/* Floating colorful blobs */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-200 rounded-full opacity-50"></div>
          <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-indigo-200 rounded-full opacity-40"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            { icon: <FaTasks className="text-blue-500 text-4xl mb-3 mx-auto" />, title: "Kanban Boards", desc: "Visualize and manage tasks efficiently with drag-and-drop.", color: "from-blue-50 to-white" },
            { icon: <FaComments className="text-green-500 text-4xl mb-3 mx-auto" />, title: "Real-Time Chat", desc: "Instant team communication with mentions & notifications.", color: "from-green-50 to-white" },
            { icon: <FaFileAlt className="text-purple-500 text-4xl mb-3 mx-auto" />, title: "Collaborative Docs", desc: "Edit documents simultaneously with your team.", color: "from-purple-50 to-white" },
            { icon: <FaFileAlt className="text-yellow-500 text-4xl mb-3 mx-auto" />, title: "File Management", desc: "Upload, share, and track version history of project files.", color: "from-yellow-50 to-white" },
            { icon: <FaBell className="text-pink-500 text-4xl mb-3 mx-auto" />, title: "Notifications", desc: "Real-time alerts for task updates, comments, and mentions.", color: "from-pink-50 to-white" },
            { icon: <FaUsers className="text-teal-500 text-4xl mb-3 mx-auto" />, title: "Team Management", desc: "Manage roles, invite members, and control access easily.", color: "from-teal-50 to-white" },
          ].map((feature, idx) => (
            <div key={idx} className={`bg-gradient-to-tr ${feature.color} p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-105 text-center`}>
              {feature.icon}
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto text-center">
          {[
            { emoji: "📝", title: "Create Workspace", desc: "Start a new project workspace and invite your team." },
            { emoji: "📊", title: "Manage Tasks", desc: "Assign tasks, move them on Kanban, track progress." },
            { emoji: "💬", title: "Collaborate", desc: "Chat, comment, and edit documents together in real-time." },
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-lg bg-white shadow hover:shadow-lg transition transform hover:-translate-y-2">
              <div className="text-6xl mb-4">{item.emoji}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12">Our Impact</h2>
        <div className="flex flex-wrap justify-center gap-10 max-w-6xl mx-auto text-center">
          {[
            { num: "500+", label: "Projects Completed", icon: <FaRocket className="text-blue-500 text-3xl mx-auto mb-2"/> },
            { num: "1200+", label: "Active Tasks", icon: <FaTasks className="text-green-500 text-3xl mx-auto mb-2"/> },
            { num: "300+", label: "Team Members", icon: <FaUsers className="text-teal-500 text-3xl mx-auto mb-2"/> },
            { num: "24/7", label: "Support Available", icon: <FaClock className="text-purple-500 text-3xl mx-auto mb-2"/> },
          ].map((s, idx) => (
            <div key={idx} className="p-6 rounded-lg bg-gray-50 shadow hover:shadow-lg transition transform hover:-translate-y-2">
              {s.icon}
              <h3 className="text-3xl font-bold">{s.num}</h3>
              <p className="text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-12">What People Say</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            { text: "SyncSpace has transformed our team collaboration! Everything in one place.", author: "Alice K." },
            { text: "The Kanban boards and real-time chat make project management a breeze.", author: "Bob S." },
            { text: "Finally a tool that combines tasks, files, and docs in a single workspace.", author: "Charlie M." },
          ].map((t, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition">
              <p>"{t.text}"</p>
              <h4 className="mt-4 font-semibold">— {t.author}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Call-To-Action Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Boost Your Team Productivity?</h2>
        <p className="mb-8">Start using SyncSpace today and centralize all your project activities.</p>
        <div className="flex justify-center gap-4">
          <Link className="bg-white text-blue-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-transform transform hover:scale-105" to="/register">Get Started</Link>
          <Link className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-500 transition-transform transform hover:scale-105" to="/login">Login</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 text-gray-700 py-6 text-center">
        © 2025 SyncSpace. All rights reserved.
      </footer>

    </div>
  );
}
