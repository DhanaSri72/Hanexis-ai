import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-gray-400 border-t border-zinc-900 relative overflow-hidden">

      
      <div className="absolute inset-0 bg-green-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">

        
        <div className="grid md:grid-cols-5 gap-10">

         
          <div>
            <h1 className="text-2xl font-bold text-green-400">
              HANEIXS AI
            </h1>
            <p className="text-sm mt-4 leading-relaxed">
              AI automation platform that replaces manual business work with
              intelligent AI employees working 24/7.
            </p>
          </div>

          {/* PRODUCT */}
          <div>
            <h2 className="text-white font-semibold mb-4">Product</h2>
            <ul className="space-y-2 text-sm">
              <li>AI Voice Bot</li>
              <li>WhatsApp Automation</li>
              <li>Email Automation</li>
              <li>AI CRM System</li>
              <li>AI Dashboard</li>
            </ul>
          </div>

          {/* INDUSTRIES */}
          <div>
            <h2 className="text-white font-semibold mb-4">Industries</h2>
            <ul className="space-y-2 text-sm">
              <li>Manufacturing</li>
              <li>Hospitality</li>
              <li>Healthcare</li>
              <li>Logistics</li>
              <li>Ecommerce</li>
            </ul>
          </div>

          {/* VALUE */}
          <div>
            <h2 className="text-white font-semibold mb-4">Why Haneixs</h2>
            <ul className="space-y-2 text-sm">
              <li>24/7 AI Workforce</li>
              <li>No missed leads</li>
              <li>Faster sales</li>
              <li>Instant replies</li>
              <li>Secure system</li>
            </ul>
          </div>

         
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-green-400 font-semibold mb-4">
              🚀 AI Vision
            </h2>

            <p className="text-sm leading-relaxed">
              Transform your business into a fully automated AI system.
              Replace staff workload with intelligent agents handling
              communication, sales, billing, and operations.
            </p>

            <div className="mt-5 p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
              <p className="text-xs text-gray-500">
                “AI employees working 24/7 without breaks, delays, or missed leads.”
              </p>
            </div>
          </motion.div>

        </div>

        {/* bottom */}
        <div className="border-t border-zinc-900 my-12" />

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">

          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-green-400">HANEIXS AI</span>
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-green-400 cursor-pointer">Privacy</span>
            <span className="hover:text-green-400 cursor-pointer">Terms</span>
            <span className="hover:text-green-400 cursor-pointer">Security</span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;