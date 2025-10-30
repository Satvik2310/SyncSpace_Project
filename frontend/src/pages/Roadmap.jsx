import React from "react";
import Navbar from "../components/Navbar";
import { Rocket, Brain, Smartphone, Link2 } from "lucide-react";

export default function Roadmap() {
  const roadmap = [
    {
      quarter: "Q1 2025",
      feature: "Launch Core Platform",
      desc: "Introduce the collaborative workspace foundation with real-time sync and Kanban.",
      icon: <Rocket className="w-10 h-10 text-blue-600" />,
    },
    {
      quarter: "Q2 2025",
      feature: "AI-Powered Insights",
      desc: "Add intelligent task suggestions and team productivity analytics.",
      icon: <Brain className="w-10 h-10 text-blue-600" />,
    },
    {
      quarter: "Q3 2025",
      feature: "Mobile App Release",
      desc: "Seamless collaboration on the go with full mobile experience.",
      icon: <Smartphone className="w-10 h-10 text-blue-600" />,
    },
    {
      quarter: "Q4 2025",
      feature: "Public API + Integrations",
      desc: "Enable developers to build on top of SyncSpace with open APIs and deeper tool integrations.",
      icon: <Link2 className="w-10 h-10 text-blue-600" />,
    },
  ];

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 py-20 px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-4">
            Product <span className="text-blue-600">Roadmap</span>
          </h1>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Here’s what’s coming next for SyncSpace. We’re constantly innovating to make teamwork seamless.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto before:content-[''] before:absolute before:left-1/2 before:top-0 before:bottom-0 before:w-1 before:bg-blue-200 before:transform before:-translate-x-1/2">
          {roadmap.map((item, index) => (
            <div
              key={index}
              className={`relative flex items-center mb-16 ${
                index % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`w-5/12 bg-white border border-gray-200 rounded-2xl shadow-lg p-6 transition-all hover:-translate-y-1 hover:shadow-xl ${
                  index % 2 === 0 ? "text-left" : "text-right"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <h3 className="text-2xl font-bold text-gray-900">{item.quarter}</h3>
                  </div>
                </div>
                <h4 className="text-xl font-semibold text-blue-600 mb-2">{item.feature}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </div>

              {/* Connector Dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 bg-blue-600 w-6 h-6 rounded-full border-4 border-white shadow-md"></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-24">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Excited for what’s next?
          </h2>
          <p className="text-gray-600 mb-8">
            Join us early and be part of SyncSpace’s growth journey!
          </p>
          <a
            href="/register"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Get Started Now
          </a>
        </div>
      </section>
    </>
  );
}
