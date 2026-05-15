import React from "react";
import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section className="w-full py-28 bg-black relative overflow-hidden">

      
      <motion.div
        animate={{ x: [0, 80, 0], y: [0, -60, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        className="absolute top-10 left-10 w-72 h-72 bg-green-500/20 rounded-full blur-3xl"
      />

      <motion.div
        animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
        className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"
      />

      <div className="relative max-w-5xl mx-auto text-center px-6">

        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 text-green-400 text-sm mb-6"
        >
          🤖 AI Automation Engine Active
        </motion.div>

        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold text-white"
        >
          Let AI Run Your{" "}
          <span className="text-green-400">Entire Business</span>
        </motion.h1>

        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 mt-5 text-sm md:text-lg"
        >
          HANEIXS AI works like a 24/7 digital employee team handling calls, WhatsApp,
          emails, sales, billing, and operations automatically.
        </motion.p>

        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-wrap justify-center gap-3 text-xs md:text-sm"
        >
          {[
            "⚡ 24/7 AI Workforce",
            "📞 Voice Bot Automation",
            "💬 WhatsApp AI",
            "📧 Email AI",
            "📊 Smart Dashboard",
          ].map((item, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.1 }}
              className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-gray-300"
            >
              {item}
            </motion.span>
          ))}
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-col md:flex-row gap-4 justify-center"
        >

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium shadow-lg shadow-green-500/20"
          >
            🚀 Start Free Trial
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-3 rounded-xl border border-green-500 text-green-400 hover:bg-green-500/10"
          >
            🎥 Watch AI Demo
          </motion.button>

        </motion.div>

        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xs text-gray-500 mt-12"
        >
          Built for Manufacturing • Hospitality • Healthcare • Ecommerce • Logistics
        </motion.p>

      </div>
    </section>
  );
};

export default CTA;