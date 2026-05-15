import React from "react";
import { motion } from "framer-motion";
import {
  PhoneMissed,
  MessageCircleWarning,
  AlertTriangle,
  Clock3,
  FileWarning,
  Users,
  Boxes,
  ShieldAlert,
} from "lucide-react";

const problems = [
  {
    icon: <PhoneMissed size={22} />,
    title: "Missed Customer Calls",
    desc: "Businesses lose leads when calls are not answered instantly.",
  },
  {
    icon: <MessageCircleWarning size={22} />,
    title: "Delayed WhatsApp Replies",
    desc: "Customers expect fast responses and move to competitors.",
  },
  {
    icon: <AlertTriangle size={22} />,
    title: "Lost Enquiries",
    desc: "Manual communication causes missed opportunities.",
  },
  {
    icon: <Clock3 size={22} />,
    title: "Slow Follow-Ups",
    desc: "Delayed responses reduce sales conversion and trust.",
  },
  {
    icon: <FileWarning size={22} />,
    title: "Manual Quotation Work",
    desc: "Teams spend too much time handling repetitive tasks.",
  },
  {
    icon: <Users size={22} />,
    title: "Staff Dependency",
    desc: "Operations slow down when employees are unavailable.",
  },
  {
    icon: <Boxes size={22} />,
    title: "Inventory Confusion",
    desc: "Poor coordination creates stock issues and delays.",
  },
  {
    icon: <ShieldAlert size={22} />,
    title: "Customer Complaints",
    desc: "Slow support creates poor customer experience.",
  },
];

const ProblemSection = () => {
  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-24 px-4 sm:px-6">

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[700px] h-[300px] sm:h-[500px] bg-red-500/10 blur-[120px] sm:blur-[150px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-red-400 font-medium mb-3 text-xs sm:text-sm">
            BUSINESS PROBLEMS
          </p>

          <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white leading-tight">
            Why Businesses Need{" "}
            <span className="text-red-400">AI Automation</span>
            {" "}Now
          </h2>

          <p className="text-slate-400 text-sm sm:text-lg mt-4 sm:mt-6">
            Most businesses lose customers because communication is still manual.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-20">

          {problems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative overflow-hidden border border-slate-800 bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 hover:border-red-500/40 transition"
            >

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

              {/* Icon */}
              <div className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-4 sm:mb-6">
                {item.icon}
              </div>

              {/* Content */}
              <div className="relative z-10">

                <h3 className="text-base sm:text-xl font-semibold text-white mb-2 sm:mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>

              </div>

              {/* Bottom Line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-400 group-hover:w-full transition-all duration-500"></div>

            </motion.div>
          ))}

        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-20 text-center"
        >

          <div className="inline-flex items-start sm:items-center gap-2 sm:gap-3 border border-slate-800 bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-full px-4 sm:px-6 py-3 sm:py-4 max-w-full sm:max-w-2xl">

            <span className="w-2 h-2 sm:w-3 sm:h-3 mt-1 sm:mt-0 bg-red-400 rounded-full animate-pulse"></span>

            <p className="text-slate-300 text-xs sm:text-base">
              Customers expect instant communication. Delayed response = lost business.
            </p>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default ProblemSection;