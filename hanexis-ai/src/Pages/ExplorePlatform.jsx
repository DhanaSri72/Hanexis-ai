import React from "react";
import { motion } from "framer-motion";
import {
  Bot,
  PhoneCall,
  MessageSquare,
  Mail,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: <PhoneCall size={28} />,
    title: "AI Voice Automation",
    desc: "Handle incoming and outgoing customer calls automatically with human-like AI conversations.",
  },
  {
    icon: <MessageSquare size={28} />,
    title: "WhatsApp AI Bot",
    desc: "Instant replies, quotation sharing, booking confirmations, and customer communication.",
  },
  {
    icon: <Mail size={28} />,
    title: "Email Intelligence",
    desc: "AI reads, analyzes, categorizes, and responds to business emails automatically.",
  },
  {
    icon: <BarChart3 size={28} />,
    title: "Reports & Analytics",
    desc: "Track operations, customer engagement, sales performance, and workflow insights.",
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Secure AI Operations",
    desc: "Enterprise-grade security with centralized automation management and monitoring.",
  },
  {
    icon: <Bot size={28} />,
    title: "24/7 AI Employees",
    desc: "AI systems work continuously without breaks, delays, or missed communication.",
  },
];

const ExplorePlatform = () => {
  return (
    <section className="relative w-full bg-black text-white py-28 px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/10 blur-3xl rounded-full" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-green-500/10 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <div className="inline-flex items-center gap-2 border border-green-500/20 bg-green-500/10 text-green-400 px-4 py-2 rounded-full text-sm">
            <Bot size={16} />
            Explore Hanexis Platform
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mt-8 leading-tight">
            One AI Ecosystem <br />
            For Complete Business Automation
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mt-6 text-lg leading-relaxed">
            Hanexis AI combines communication, operations, customer support,
            reservations, reporting, workflow management, and automation
            into one centralized AI-powered platform.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mt-20">

          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                borderColor: "rgba(34,197,94,0.5)",
              }}
              className="group relative bg-zinc-950 border border-zinc-800 rounded-3xl p-8 transition duration-300 overflow-hidden"
            >

              {/* Glow */}
              <div className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/5 transition duration-500" />

              <div className="relative z-10">

                <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-semibold mt-6">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-relaxed">
                  {item.desc}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default ExplorePlatform;