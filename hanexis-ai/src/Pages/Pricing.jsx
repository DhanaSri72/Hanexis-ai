import React from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "₹999",
    desc: "Perfect for startups and small businesses.",
    features: [
      "AI WhatsApp Automation",
      "Basic AI Voice Support",
      "Email Automation",
      "24/7 Auto Replies",
    ],
    button: "Get Started",
    highlight: false,
  },
  {
    name: "Professional",
    price: "₹4999",
    desc: "Advanced AI automation for growing businesses.",
    features: [
      "Advanced AI Voice Bot",
      "AI Email Automation",
      "CRM & Lead Management",
      "Workflow Automation",
      "Analytics Dashboard",
      "Priority Support",
    ],
    button: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "Complete AI ecosystem for large enterprises.",
    features: [
      "Custom AI Integrations",
      "Unlimited AI Automation",
      "AI Operations Management",
      "Dedicated AI Support",
      "Smart Tally Integration",
      "Enterprise Dashboard",
    ],
    button: "Contact Sales",
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <section className="w-full bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-green-400">
            AI Plans Built for Modern Businesses
          </h1>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Choose the perfect AI automation plan for your business operations,
            customer communication, and workflow management.
          </p>
        </motion.div>

        {/* PRICING GRID */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {plans.map((plan, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className={`relative rounded-3xl border p-8 overflow-hidden ${
                plan.highlight
                  ? "border-green-500 bg-green-500/10"
                  : "border-zinc-800 bg-zinc-900"
              }`}
            >

              {/* Glow */}
              {plan.highlight && (
                <div className="absolute inset-0 bg-green-500/10 blur-3xl" />
              )}

              {/* Badge */}
              {plan.highlight && (
                <div className="absolute top-4 right-4 bg-green-500 text-black text-xs px-3 py-1 rounded-full font-semibold">
                  MOST POPULAR
                </div>
              )}

              {/* CONTENT */}
              <div className="relative z-10">

                <h2 className="text-2xl font-bold text-white">
                  {plan.name}
                </h2>

                <p className="text-gray-400 mt-2 text-sm">
                  {plan.desc}
                </p>

                <div className="mt-6">
                  <span className="text-5xl font-bold text-green-400">
                    {plan.price}
                  </span>

                  {plan.price !== "Custom" && (
                    <span className="text-gray-500 ml-2">/month</span>
                  )}
                </div>

                {/* FEATURES */}
                <div className="mt-8 space-y-4">
                  {plan.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 text-gray-300"
                    >
                      <div className="w-2 h-2 rounded-full bg-green-400" />

                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* BUTTON */}
                <button
                  className={`w-full mt-10 py-3 rounded-xl font-medium transition ${
                    plan.highlight
                      ? "bg-green-500 hover:bg-green-400 text-black"
                      : "bg-zinc-800 hover:bg-zinc-700 text-white"
                  }`}
                >
                  {plan.button}
                </button>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Pricing;