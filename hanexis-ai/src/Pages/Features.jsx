import React from "react";
import { motion } from "framer-motion";

const features = [
  {
    title: "24/7 AI Automation",
    desc: "Your business runs non-stop with AI handling customers, calls, emails, and WhatsApp automatically.",
    icon: "⏰",
  },
  {
    title: "AI Voice Intelligence",
    desc: "Real-time voice handling for calls, bookings, support, and customer queries like a human agent.",
    icon: "🎤",
  },
  {
    title: "Smart WhatsApp AI",
    desc: "Instant replies, order updates, catalog sharing, and automated customer engagement.",
    icon: "💬",
  },
  {
    title: "Email Intelligence System",
    desc: "Reads emails, detects intent, and converts them into leads, orders, or support tickets.",
    icon: "📧",
  },
  {
    title: "AI Sales Automation",
    desc: "Automates follow-ups, quotations, lead tracking, and improves conversion rates.",
    icon: "📈",
  },
  {
    title: "Business Dashboard",
    desc: "Real-time analytics, reports, and insights for better decision making.",
    icon: "📊",
  },
];

const Features = () => {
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
            Powerful AI Features
          </h1>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Hanexis combines multiple AI systems into one powerful automation
            platform designed for all industries.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {features.map((item, index) => (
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

export default Features;