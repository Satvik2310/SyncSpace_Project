import React from "react";
import Navbar from "../components/Navbar";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Aarav Sharma",
      feedback: "SyncSpace made team collaboration 10x faster and effortless.",
      role: "Product Manager, TechNova",
    },
    {
      name: "Priya Verma",
      feedback: "Absolutely love the clean design and real-time collaboration — it feels magical!",
      role: "UI/UX Designer, Creatify",
    },
    {
      name: "Rohit Singh",
      feedback: "Perfect for managing remote projects — smooth, intuitive, and powerful.",
      role: "Project Lead, CloudLink",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 py-20 px-6 text-center">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-4">
            What Our <span className="text-blue-600">Users</span> Say
          </h1>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Thousands of teams rely on SyncSpace to bring their projects to life — faster, smarter, and together.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="relative bg-white border border-gray-200 rounded-2xl shadow-lg p-8 transition-all hover:-translate-y-1 hover:shadow-2xl"
            >
              <Quote className="w-10 h-10 text-blue-500 absolute top-6 left-6 opacity-20" />

              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="italic text-gray-700 mb-6 text-lg">“{r.feedback}”</p>
              <h3 className="font-semibold text-blue-600 text-xl">{r.name}</h3>
              <p className="text-gray-500 text-sm">{r.role}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Join the SyncSpace community</h2>
          <p className="text-gray-600 mb-8">
            Start collaborating today and see why teams love working in SyncSpace.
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
