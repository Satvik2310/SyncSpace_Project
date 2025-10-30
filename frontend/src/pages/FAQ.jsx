import React, { useState } from "react";
import Navbar from "../components/Navbar"; // 🟦 Make sure path sahi ho
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "Is SyncSpace free?",
      a: "Yes! You can start for free with limited features. We also offer premium plans with advanced tools for growing teams.",
    },
    {
      q: "Can I add my team?",
      a: "Absolutely! You can invite members to your workspace and collaborate in real-time using chat, Kanban, and file sharing.",
    },
    {
      q: "Do you offer integrations?",
      a: "Yes, SyncSpace supports popular integrations like GitHub, Google Drive, Slack, and Notion for seamless workflow syncing.",
    },
    {
      q: "Is my data secure?",
      a: "We use end-to-end encryption and secure cloud storage to ensure your files and communications remain protected.",
    },
    {
      q: "Can I use SyncSpace for client projects?",
      a: "Yes, SyncSpace is perfect for both internal teams and client-based collaborations — manage multiple projects effortlessly.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 py-20 px-6 flex flex-col items-center">
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-4">
            <HelpCircle className="inline-block text-blue-600 mr-3" size={50} />
            FAQs
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Got questions? We’ve got answers. Here’s everything you need to know about SyncSpace.
          </p>
        </div>

        {/* FAQ List */}
        <div className="w-full max-w-3xl space-y-6">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center p-6">
                <h2 className="text-xl font-semibold text-gray-800">
                  {item.q}
                </h2>
                {openIndex === index ? (
                  <ChevronUp className="text-blue-600" />
                ) : (
                  <ChevronDown className="text-gray-500" />
                )}
              </div>

              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-600 border-t border-gray-100">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Tagline */}
        <p className="text-gray-500 text-md mt-16 italic text-center">
          “Still curious? Reach out via our Contact page — we’re happy to help!”
        </p>
      </section>
    </>
  );
}
