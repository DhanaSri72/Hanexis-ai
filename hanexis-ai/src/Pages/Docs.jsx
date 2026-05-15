import React from "react";
import { motion } from "framer-motion";

const docsData = [
  {
    title: "AI Voice Bot Setup",
    desc: "Learn how to configure AI voice calling, smart responses, and multilingual communication.",
    icon: "🎤",
  },
  {
    title: "WhatsApp Automation",
    desc: "Integrate AI-powered WhatsApp workflows, auto replies, and customer engagement systems.",
    icon: "💬",
  },
  {
    title: "Email Intelligence",
    desc: "Understand AI email reading, enquiry detection, and workflow automation setup.",
    icon: "📧",
  },
  {
    title: "API Integration",
    desc: "Connect Hanexis AI with your CRM, ERP, Tally, or third-party applications.",
    icon: "🔗",
  },
  {
    title: "Analytics Dashboard",
    desc: "Track AI performance, customer interactions, reports, and operational analytics.",
    icon: "📊",
  },
  {
    title: "Security & Access",
    desc: "Manage authentication, user roles, permissions, and enterprise-grade AI security.",
    icon: "🔐",
  },
];

const Docs = () => {
  return (
    <section className="w-full bg-black text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-green-400">
            Hanexis AI Documentation
          </h1>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Everything you need to integrate, configure, and scale your AI
            automation ecosystem with Hanexis.
          </p>
        </motion.div>

        {/* SEARCH */}
        <div className="mt-10 flex justify-center">
          <input
            type="text"
            placeholder="Search documentation..."
            className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 outline-none text-white focus:border-green-500 transition"
          />
        </div>

        {/* DOCS GRID */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">

          {docsData.map((doc, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-green-500 transition cursor-pointer"
            >

              <div className="text-4xl">
                {doc.icon}
              </div>

              <h3 className="text-xl font-semibold mt-4 text-white">
                {doc.title}
              </h3>

              <p className="text-gray-400 mt-3 text-sm leading-relaxed">
                {doc.desc}
              </p>

              <button className="mt-6 text-green-400 hover:text-green-300 transition">
                Read Documentation →
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Docs;