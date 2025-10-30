import React, { useState } from "react";
import Navbar from "../components/Navbar"; // 🟦 Make sure path sahi ho
import { Mail, User, MessageSquare } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Thanks for contacting SyncSpace! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 flex flex-col items-center justify-center px-6 py-24">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-4">
            Contact <span className="text-blue-600">SyncSpace</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions, feedback, or ideas? We’d love to connect.  
            Drop us a message and our team will get in touch shortly.
          </p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg bg-white/80 backdrop-blur-md border border-gray-200 shadow-xl rounded-3xl p-10 space-y-6 transition-all hover:shadow-2xl"
        >
          <div className="flex items-center border rounded-lg p-3 bg-gray-50 focus-within:ring-2 ring-blue-400">
            <User className="text-blue-600 mr-3" />
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-gray-700"
              required
            />
          </div>

          <div className="flex items-center border rounded-lg p-3 bg-gray-50 focus-within:ring-2 ring-blue-400">
            <Mail className="text-blue-600 mr-3" />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-gray-700"
              required
            />
          </div>

          <div className="flex items-start border rounded-lg p-3 bg-gray-50 focus-within:ring-2 ring-blue-400">
            <MessageSquare className="text-blue-600 mr-3 mt-1" />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-gray-700 resize-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 active:scale-[0.98] transition-all"
          >
            Send Message
          </button>
        </form>

        {/* Contact Info Section */}
        <div className="mt-16 text-center text-gray-700 space-y-2">
          <p className="text-lg font-medium">
            📍 <span className="text-blue-600">SyncSpace HQ:</span> Bengaluru, India
          </p>
          <p className="text-lg font-medium">
            📧 <span className="text-blue-600">support@syncspace.io</span>
          </p>
          <p className="italic text-gray-500 mt-2">
            “We value every message — let’s build something great together.”
          </p>
        </div>
      </section>
    </>
  );
}
