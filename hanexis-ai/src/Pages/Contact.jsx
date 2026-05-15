import React from "react";
import { motion } from "framer-motion";
import {
  PhoneCall,
  Mail,
  MapPin,
  MessageSquareText,
  Clock3,
} from "lucide-react";

const Contact = () => {
  return (
    <section className="w-full min-h-screen bg-black text-white px-6 py-32 overflow-hidden">

      {/* TOP HEADING */}
      <div className="max-w-7xl mx-auto text-center">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 border border-green-500/20 bg-green-500/10 px-5 py-2 rounded-full text-green-400 text-sm"
        >
          🤖 AI Business Automation Platform
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold mt-8 leading-tight"
        >
          Let’s Build Your
          <span className="text-green-400"> AI Workforce</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-3xl mx-auto text-gray-400 text-lg mt-6 leading-relaxed"
        >
          Hanexis helps businesses automate communication, customer handling,
          reservations, operations, inventory, dispatch, billing, marketing,
          and workflow management using intelligent AI systems operating 24/7.
        </motion.p>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto mt-20 grid lg:grid-cols-2 gap-12 items-start">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >

          {/* CARD */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500/40 transition">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <PhoneCall className="text-green-400" size={26} />
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  AI Consultation
                </h3>

                <p className="text-gray-400 mt-1">
                  Discuss your business automation requirements.
                </p>
              </div>
            </div>

          </div>

          {/* CARD */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500/40 transition">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <Mail className="text-green-400" size={26} />
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  Business Email
                </h3>

                <p className="text-gray-400 mt-1">
                  support@hanexis.ai
                </p>
              </div>
            </div>

          </div>

          {/* CARD */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500/40 transition">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <MessageSquareText className="text-green-400" size={26} />
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  AI WhatsApp Support
                </h3>

                <p className="text-gray-400 mt-1">
                  Instant AI-powered customer communication.
                </p>
              </div>
            </div>

          </div>

          {/* CARD */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500/40 transition">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <Clock3 className="text-green-400" size={26} />
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  24/7 AI Operations
                </h3>

                <p className="text-gray-400 mt-1">
                  Continuous AI automation without delays or downtime.
                </p>
              </div>
            </div>

          </div>

        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >

          {/* GLOW */}
          <div className="absolute inset-0 bg-green-500/10 blur-3xl rounded-full" />

          <div className="relative bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

            <h2 className="text-3xl font-bold">
              Start AI Automation
            </h2>

            <p className="text-gray-400 mt-3">
              Tell us about your industry and automation goals.
            </p>

            {/* FORM */}
            <div className="space-y-5 mt-8">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-green-500 transition"
              />

              <input
                type="email"
                placeholder="Business Email"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-green-500 transition"
              />

              <input
                type="text"
                placeholder="Company Name"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-green-500 transition"
              />

              <select className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-green-500 transition text-gray-400">
                <option>Select Industry</option>
                <option>Manufacturing</option>
                <option>Hospitality</option>
                <option>Healthcare</option>
                <option>Logistics</option>
                <option>Ecommerce</option>
                <option>Restaurant</option>
              </select>

              <textarea
                rows="5"
                placeholder="Describe your AI automation requirements..."
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-green-500 transition resize-none"
              />

              <button className="w-full bg-green-500 hover:bg-green-400 text-black py-4 rounded-xl font-semibold transition duration-300 hover:shadow-[0px_0px_40px_rgba(34,197,94,0.35)]">
                Request AI Consultation
              </button>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Contact;