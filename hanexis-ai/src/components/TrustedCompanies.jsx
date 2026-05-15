import React from "react";
import { motion } from "framer-motion";

const companies = [
  "Manufacturing",
  "Hospitality",
  "Healthcare",
  "Logistics",
  "Restaurants",
  "Ecommerce",
  "Retail",
  "Enterprises",
];

const TrustedCompanies = () => {
  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-24 px-4 sm:px-6">

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[700px] h-[200px] sm:h-[300px] bg-cyan-500/10 blur-[120px] sm:blur-[140px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-cyan-400 font-medium mb-3 sm:mb-4 text-xs sm:text-sm">
            TRUSTED AI AUTOMATION PLATFORM
          </p>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Trusted By Modern Businesses
            <br />
            Across Every Industry
          </h2>

          <p className="text-slate-400 mt-4 sm:mt-6 max-w-2xl mx-auto text-sm sm:text-lg">
            Hanexis helps businesses automate communication,
            operations, reservations, sales, and workflows using AI systems.
          </p>
        </motion.div>

        {/* Marquee */}
        <div className="relative mt-12 sm:mt-20 overflow-hidden">

          {/* Fade edges */}
          <div className="absolute left-0 top-0 w-20 sm:w-40 h-full bg-gradient-to-r from-black to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-20 sm:w-40 h-full bg-gradient-to-l from-black to-transparent z-10"></div>

          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-4 sm:gap-6 w-max"
          >
            {[...companies, ...companies].map((company, index) => (
              <div
                key={index}
                className="min-w-[160px] sm:min-w-[240px] border border-slate-800 bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl px-4 sm:px-8 py-4 sm:py-6 flex items-center justify-center hover:border-cyan-500/40 transition"
              >
                <h3 className="text-sm sm:text-xl font-semibold text-white text-center">
                  {company}
                </h3>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mt-12 sm:mt-20">

          {[
            { number: "24/7", label: "AI Operations" },
            { number: "180K+", label: "Automated Replies" },
            { number: "12K+", label: "AI Calls Handled" },
            { number: "950+", label: "Businesses Connected" },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-slate-800 bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-8 text-center"
            >
              <h3 className="text-2xl sm:text-4xl font-bold text-white">
                {item.number}
              </h3>

              <p className="text-slate-400 mt-2 sm:mt-3 text-xs sm:text-base">
                {item.label}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default TrustedCompanies;