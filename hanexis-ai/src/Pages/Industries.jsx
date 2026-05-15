import React from "react";
import { motion } from "framer-motion";

const industries = [
  {
    title: "Hospitality",
    desc: "AI handles room bookings, guest communication, banquet enquiries, and 24/7 support.",
    icon: "🏨",
  },
  {
    title: "Restaurants & Cafes",
    desc: "Automates food orders, menu sharing, reservations, and customer updates instantly.",
    icon: "🍽️",
  },
  {
    title: "E-commerce",
    desc: "Manages order tracking, delivery updates, returns, and customer support automatically.",
    icon: "🛍️",
  },
  {
    title: "Healthcare",
    desc: "Schedules appointments, sends reminders, and manages patient communication.",
    icon: "🩺",
  },
  {
    title: "Logistics",
    desc: "Tracks shipments, provides live updates, and handles delivery coordination.",
    icon: "🚚",
  },
  {
    title: "Manufacturing",
    desc: "Handles dealer communication, bulk orders, inventory, and dispatch updates.",
    icon: "🏭",
  },
];

const Industries = () => {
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
            Industries We Serve
          </h1>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Hanexis AI adapts to every business type and automates operations,
            communication, and customer management across industries.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {industries.map((item, index) => (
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

export default Industries;