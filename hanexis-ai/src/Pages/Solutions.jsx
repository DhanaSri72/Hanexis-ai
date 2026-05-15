import React from "react";
import { motion } from "framer-motion";

const solutions = [
  {
    title: "AI Voice Bot",
    desc: "Handles incoming/outgoing calls, bookings, reminders, and customer support 24/7 like a real executive.",
    icon: "🎤",
  },
  {
    title: "AI WhatsApp Automation",
    desc: "Instant replies, order updates, quotations, catalog sharing, and customer engagement automation.",
    icon: "💬",
  },
  {
    title: "AI Email Automation",
    desc: "Reads emails, detects intent, converts into leads, orders, and automated workflows.",
    icon: "📧",
  },
  {
    title: "AI Sales & CRM",
    desc: "Automatically manages leads, follow-ups, quotations, and customer pipeline tracking.",
    icon: "📊",
  },
  {
    title: "AI Inventory System",
    desc: "Smart inventory tracking, stock alerts, and automated purchase suggestions.",
    icon: "📦",
  },
  {
    title: "AI Dispatch & Operations",
    desc: "Manages deliveries, logistics tracking, and real-time operational coordination.",
    icon: "🚚",
  },
];

const Solutions = () => {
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
            AI Automation Solutions
          </h1>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Hanexis AI provides a complete automation ecosystem for all industries
            including voice, WhatsApp, email, sales, operations, and more.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {solutions.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-green-500 transition"
            >
              <div className="text-3xl">{item.icon}</div>

              <h3 className="text-xl font-semibold mt-4 text-green-400">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-2 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Solutions;