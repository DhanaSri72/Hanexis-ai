import React, { useState } from "react";
import { motion } from "framer-motion";

const EmailAutomation = () => {
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [loading, setLoading] = useState(false);

  const emails = [
    {
      id: 1,
      from: "customer@gmail.com",
      subject: "Pricing enquiry",
      body: "What is your automation pricing?",
    },
    {
      id: 2,
      from: "hotel@gmail.com",
      subject: "Booking system",
      body: "Need AI booking automation for hotel.",
    },
    {
      id: 3,
      from: "store@gmail.com",
      subject: "Order update",
      body: "Where is my order status?",
    },
  ];

  const getAIReply = (text) => {
    const msg = text.toLowerCase();

    if (msg.includes("price")) return "Plans start from ₹999/month 🚀";
    if (msg.includes("booking"))
      return "Yes 👍 We provide full AI booking automation.";
    if (msg.includes("order"))
      return "Your order is being processed 📦 We will update you soon.";

    return "Got it 👍 AI is processing your request.";
  };

  const openEmail = (email) => {
    setSelectedEmail(email);
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 600);
  };

  return (
    <div className="w-full h-screen bg-black text-white flex">

      {/* LEFT PANEL */}
      <div className="w-[340px] bg-zinc-950 border-r border-zinc-800 flex flex-col">
        <div className="p-5 border-b border-zinc-800">
          <h1 className="text-green-400 text-lg font-semibold">
            📧 HANEIXS Inbox
          </h1>
          <p className="text-xs text-gray-500">
            Email Automation SaaS
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {emails.map((email) => (
            <motion.div
              key={email.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => openEmail(email)}
              className={`p-3 rounded-lg cursor-pointer border ${
                selectedEmail?.id === email.id
                  ? "border-green-500 bg-zinc-900"
                  : "border-zinc-800 bg-zinc-950 hover:bg-zinc-900"
              }`}
            >
              <p className="text-xs text-green-400">{email.from}</p>
              <p className="font-medium text-sm">{email.subject}</p>
              <p className="text-xs text-gray-400 truncate">
                {email.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 flex items-center justify-center p-8">

        {!selectedEmail ? (
          <div className="text-gray-500 text-center">
            <p className="text-lg">Select an email</p>
            <p className="text-sm mt-1">
              AI will analyze and respond instantly
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl space-y-6"
          >

            {/* EMAIL */}
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5">
              <p className="text-green-400 text-sm">
                {selectedEmail.from}
              </p>

              <h2 className="text-xl font-semibold mt-2">
                {selectedEmail.subject}
              </h2>

              <p className="text-gray-300 mt-3">
                {selectedEmail.body}
              </p>
            </div>

            {/* AI RESPONSE */}
            <div className="bg-zinc-950 border border-green-500/20 rounded-xl p-5">
              <h3 className="text-green-400 font-medium">
                🧠 AI Engine
              </h3>

              {loading ? (
                <p className="text-gray-400 mt-3 animate-pulse">
                  AI analyzing email...
                </p>
              ) : (
                <p className="text-gray-200 mt-3">
                  {getAIReply(selectedEmail.body)}
                </p>
              )}
            </div>

            {/* ACTIONS */}
            <div className="flex gap-3">
              <button className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700">
                Reply
              </button>

              <button className="bg-zinc-800 px-4 py-2 rounded-lg hover:bg-zinc-700">
                Archive
              </button>

              <button className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700">
                Delete
              </button>
            </div>

          </motion.div>
        )}
      </div>
    </div>
  );
};

export default EmailAutomation;