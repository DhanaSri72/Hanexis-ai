import React from "react";
import { motion } from "framer-motion";
import {
  PhoneCall,
  MessageSquareText,
  Mail,
  Headphones,
  CalendarCheck,
  Receipt,
  Boxes,
  Megaphone,
  BarChart3,
} from "lucide-react";

const services = [
  {
    icon: <PhoneCall size={24} />,
    title: "AI Voice Calling",
    desc: "Automate incoming and outgoing customer communication using intelligent AI voice agents.",
  },
  {
    icon: <MessageSquareText size={24} />,
    title: "WhatsApp Automation",
    desc: "Instant replies, booking confirmations, customer support, and automated messaging.",
  },
  {
    icon: <Mail size={24} />,
    title: "AI Email Automation",
    desc: "Automatically process enquiries, RFQs, complaints, and customer emails.",
  },
  {
    icon: <Headphones size={24} />,
    title: "AI Customer Support",
    desc: "24/7 AI-powered customer assistance without delays or missed communication.",
  },
  {
    icon: <CalendarCheck size={24} />,
    title: "Reservation Management",
    desc: "Handle bookings, appointments, confirmations, and reminders automatically.",
  },
  {
    icon: <Receipt size={24} />,
    title: "Billing Automation",
    desc: "Smart invoice sharing, payment reminders, and collection tracking.",
  },
  {
    icon: <Boxes size={24} />,
    title: "Inventory Intelligence",
    desc: "Track inventory, dispatch coordination, and operational workflow management.",
  },
  {
    icon: <Megaphone size={24} />,
    title: "Marketing Automation",
    desc: "Automate campaigns, promotions, customer engagement, and broadcasts.",
  },
];

const Services = () => {
  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-24 px-4 sm:px-6">

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[700px] h-[250px] sm:h-[400px] bg-cyan-500/10 blur-[120px] sm:blur-[160px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-cyan-400 font-medium mb-3 text-xs sm:text-sm">
            COMPLETE AI ECOSYSTEM
          </p>

          <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white leading-tight">
            AI Automation Services
            <br />
            For Modern Businesses
          </h2>

          <p className="text-slate-400 text-sm sm:text-lg mt-4 sm:mt-6">
            Everything works together inside one centralized AI ecosystem.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-20">

          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative overflow-hidden border border-slate-800 bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 hover:border-cyan-500/40 transition"
            >

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              {/* Icon */}
              <div className="relative z-10 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4 sm:mb-6">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="relative z-10 text-base sm:text-xl font-semibold text-white mb-2 sm:mb-4">
                {service.title}
              </h3>

              {/* Desc */}
              <p className="relative z-10 text-slate-400 text-xs sm:text-sm leading-relaxed">
                {service.desc}
              </p>

              {/* Bottom Line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 group-hover:w-full transition-all duration-500"></div>

            </motion.div>
          ))}

        </div>

        {/* Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-24"
        >
          <div className="relative overflow-hidden border border-slate-800 bg-white/5 backdrop-blur-2xl rounded-3xl sm:rounded-[40px] p-5 sm:p-8 md:p-12">

            {/* Glow */}
            <div className="absolute top-0 right-0 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-cyan-500/10 blur-[100px] sm:blur-[120px] rounded-full"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

              {/* Left */}
              <div>

                <p className="text-cyan-400 font-medium mb-3 text-xs sm:text-sm">
                  SMART BUSINESS OPERATIONS
                </p>

                <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                  One Platform.
                  <br />
                  Complete AI Automation.
                </h3>

                <p className="text-slate-400 text-sm sm:text-lg mt-4 sm:mt-6">
                  Hanexis combines all business automation into one ecosystem.
                </p>

              </div>

              {/* Right */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="grid grid-cols-2 gap-3 sm:gap-4"
              >
                {["AI Voice Bot", "WhatsApp AI", "Email AI", "Dashboard"].map(
                  (item, index) => (
                    <div
                      key={index}
                      className="border border-slate-800 bg-black/40 rounded-xl sm:rounded-3xl p-4 sm:p-6"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-white text-sm sm:text-base font-semibold">
                          {item}
                        </h4>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-400 animate-pulse"></div>
                      </div>

                      <div className="mt-6 sm:mt-8 flex items-center gap-2 text-green-400 text-xs sm:text-sm">
                        <BarChart3 size={16} />
                        Active
                      </div>
                    </div>
                  )
                )}
              </motion.div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Services;