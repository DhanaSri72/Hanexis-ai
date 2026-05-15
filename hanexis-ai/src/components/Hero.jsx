import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  PhoneCall,
  MessageSquareText,
  Mail,
  BarChart3,
} from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-svh w-full overflow-hidden bg-black text-white px-3 sm:px-6 pt-24 sm:pt-32 pb-16 flex items-center">

      {/* Background Glow */}
      <div className="absolute top-[-180px] left-1/2 -translate-x-1/2 w-[320px] sm:w-[900px] h-[320px] sm:h-[900px] bg-white/10 blur-[100px] sm:blur-[180px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* LEFT */}
        <div className="w-full min-w-0">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 max-w-full border border-slate-800 bg-white/5 backdrop-blur-xl px-3 sm:px-4 py-2 rounded-full text-[10px] sm:text-sm text-slate-300 mb-6 sm:mb-8 leading-snug"
          >
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="break-words">
              Future-Ready AI Business Automation Ecosystem
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[clamp(1.6rem,9vw,5rem)] font-bold leading-[1.05] tracking-tight"
          >
            AI Automation
            <br />
            <span className="bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
              Platform
            </span>
            <br />
            For All Industries
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 sm:mt-8 text-slate-400 text-xs sm:text-lg leading-6 sm:leading-8 max-w-xl"
          >
            Hanexis is a complete AI-powered business automation platform
            designed to automate communication, sales, customer handling,
            operations, reservations, inventory, dispatch, and more.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-10"
          >
            <Link to="/book-demo" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-white text-black px-6 sm:px-7 py-3 rounded-full font-semibold hover:bg-slate-200 transition text-sm sm:text-base">
                Book Demo
              </button>
            </Link>

            <Link to="/explore-platform" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto border border-slate-700 bg-white/5 px-6 sm:px-7 py-3 rounded-full font-semibold hover:bg-slate-900 transition text-sm sm:text-base">
                Explore Platform
              </button>
            </Link>
          </motion.div>

          {/* Feature Tags */}
          <div className="flex flex-wrap gap-2 mt-8 sm:mt-10">
            {[
              "AI Voice Calling",
              "WhatsApp Automation",
              "AI Email Automation",
              "24/7 AI Employees",
            ].map((item) => (
              <div
                key={item}
                className="border border-slate-800 bg-white/5 backdrop-blur-xl px-2.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-sm text-slate-300"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center w-full"
        >
          <div className="w-full max-w-md sm:max-w-xl rounded-2xl border border-slate-800 bg-white/5 backdrop-blur-2xl p-4 sm:p-6 shadow-[0px_0px_60px_rgba(255,255,255,0.06)]">

            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 gap-2">
              <div className="min-w-0">
                <h3 className="text-base sm:text-xl font-semibold truncate">
                  Hanexis AI Dashboard
                </h3>
                <p className="text-slate-400 text-[11px] sm:text-sm mt-1 truncate">
                  Real-time automation analytics
                </p>
              </div>

              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400 animate-pulse" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4 mt-4 sm:mt-5">
              {[
                {
                  icon: PhoneCall,
                  title: "24/7",
                  label: "AI Voice Calling",
                  status: "Live",
                },
                {
                  icon: MessageSquareText,
                  title: "Instant",
                  label: "WhatsApp Auto",
                  status: "Active",
                },
                {
                  icon: Mail,
                  title: "AI",
                  label: "Email Auto",
                  status: "Smart",
                },
                {
                  icon: BarChart3,
                  title: "One",
                  label: "Unified Space",
                  status: "Unified",
                },
              ].map((item, i) => {
                const Icon = item.icon;

                return (
                  <div
                    key={i}
                    className="bg-black/40 border border-slate-800 rounded-xl p-3 sm:p-5"
                  >
                    <div className="flex items-center justify-between">
                      <Icon size={16} />
                      <span className="text-green-400 text-[10px] sm:text-sm">
                        {item.status}
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-3xl font-bold mt-2 sm:mt-3">
                      {item.title}
                    </h2>

                    <p className="text-slate-400 text-[10px] sm:text-sm mt-1 line-clamp-2">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Panel */}
            <div className="mt-4 sm:mt-5 border border-slate-800 bg-black/40 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="font-medium text-xs sm:text-base">
                  AI Operations Running
                </p>
                <p className="text-slate-400 text-[10px] sm:text-sm mt-1">
                  No delays. No missed targets.
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-green-400 text-xs sm:text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                Live
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;