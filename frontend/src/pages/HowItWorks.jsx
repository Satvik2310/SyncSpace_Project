import React from "react";
import Navbar from "../components/Navbar"; // 🧭 Make sure this path is correct
import { Users, PlusCircle, FileUp, BarChart3 } from "lucide-react"; // 🧩 Icons

export default function HowItWorks() {
  const steps = [
    {
      step: "1",
      title: "Create a Workspace",
      desc: "Kickstart collaboration by setting up a workspace tailored for your team or project.",
      icon: <PlusCircle className="w-12 h-12 text-blue-600 mb-4" />,
    },
    {
      step: "2",
      title: "Invite Members",
      desc: "Bring your teammates onboard instantly — invite them via email or unique workspace link.",
      icon: <Users className="w-12 h-12 text-blue-600 mb-4" />,
    },
    {
      step: "3",
      title: "Collaborate Live",
      desc: "Work together in real-time — chat, share files, and manage boards simultaneously.",
      icon: <FileUp className="w-12 h-12 text-blue-600 mb-4" />,
    },
    {
      step: "4",
      title: "Track Progress",
      desc: "Stay informed with analytics and activity history that keeps everyone aligned.",
      icon: <BarChart3 className="w-12 h-12 text-blue-600 mb-4" />,
    },
  ];

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 py-20 px-6 text-center">
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-6">
            How <span className="text-blue-600">SyncSpace</span> Works
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            We make teamwork effortless — from setting up your workspace to tracking your team's success.  
            Here’s how SyncSpace helps your team stay in sync every step of the way.
          </p>
        </div>

        {/* Step Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {steps.map((s) => (
            <div
              key={s.step}
              className="p-8 bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center"
            >
              <div className="bg-blue-100 text-blue-600 w-12 h-12 flex items-center justify-center rounded-full font-bold text-lg mb-4">
                {s.step}
              </div>
              {s.icon}
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">{s.title}</h2>
              <p className="text-gray-600 text-md">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to experience effortless collaboration?
          </h3>
          <p className="text-gray-600 mb-8">
            Join thousands of teams already using SyncSpace to work smarter and faster together.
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
