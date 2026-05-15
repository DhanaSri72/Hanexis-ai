import React from "react";
import { motion } from "framer-motion";
import {
  PhoneIncoming,
  PhoneOutgoing,
  Mic,
  Headphones,
} from "lucide-react";

const features = [
  "AI Incoming Call Handling",
  "AI Outgoing Calls",
  "Memory-Based Conversations",
  "Emotion Detection",
  "Multi-Language Support",
  "Voice-Based Order Confirmation",
  "Call Routing",
  "Call Recording",
];

const VoiceBot = () => {
  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-24 px-4 sm:px-6 text-white">

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[700px] h-[250px] sm:h-[400px] bg-cyan-500/10 blur-[120px] sm:blur-[160px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <p className="text-cyan-400 font-medium mb-3 text-xs sm:text-sm">
            AI VOICE AUTOMATION
          </p>

          <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold leading-tight">
            Smart AI Voice Bot <br />
            For Every Industry
          </h2>

          <p className="text-slate-400 mt-4 sm:mt-6 text-sm sm:text-lg leading-relaxed">
            Hanexis AI Voice Bot handles incoming and outgoing calls, responds instantly,
            and works like a human executive 24/7.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mt-8 sm:mt-10">

            {features.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2 text-xs sm:text-sm border border-slate-800 bg-white/5 px-3 py-2 rounded-lg sm:rounded-xl"
              >
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                {item}
              </motion.div>
            ))}

          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 sm:mt-10 bg-white text-black px-6 sm:px-7 py-3 rounded-full font-semibold hover:bg-slate-200 transition"
          >
            Try Voice AI Demo
          </motion.button>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >

          {/* Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative w-full max-w-sm sm:max-w-md bg-white/5 border border-slate-800 backdrop-blur-2xl rounded-2xl sm:rounded-3xl p-5 sm:p-6"
          >

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 sm:pb-4">

              <div>
                <h3 className="font-semibold text-base sm:text-lg">
                  AI Voice Call Active
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  Connected to customer
                </p>
              </div>

              <div className="flex items-center gap-2 text-green-400 text-xs sm:text-sm">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                LIVE
              </div>

            </div>

            {/* Wave */}
            <div className="flex items-end gap-1 h-16 sm:h-20 mt-6 sm:mt-8">
              {[10, 20, 35, 15, 40, 25, 30, 18].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [h, h + 15, h] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                  className="w-1.5 sm:w-2 bg-cyan-400 rounded-full"
                />
              ))}
            </div>

            {/* Info */}
            <div className="mt-6 sm:mt-8 space-y-2 sm:space-y-3 text-xs sm:text-sm">

              <div className="flex justify-between">
                <span className="text-slate-400">Customer</span>
                <span>John Doe</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Intent</span>
                <span className="text-cyan-400">Booking</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Status</span>
                <span className="text-green-400">Handled by AI</span>
              </div>

            </div>

            {/* Icons */}
            <div className="flex justify-between mt-6 sm:mt-8 text-slate-400">

              <PhoneIncoming size={18} />
              <Mic className="text-cyan-400" size={18} />
              <PhoneOutgoing size={18} />
              <Headphones size={18} />

            </div>

          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

export default VoiceBot;