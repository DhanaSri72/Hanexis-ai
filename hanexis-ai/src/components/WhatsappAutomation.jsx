import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WhatsAppAutomation = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "ai",
      text: "Hello I am Haneixs AI Assistant. How can I help you?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  const getAIReply = (msg) => {
    const text = msg.toLowerCase();

    if (text.includes("price")) return "Our plans start from ₹999/month 🚀";
    if (text.includes("hello")) return "Hello 👋 Welcome to Haneixs AI!";
    if (text.includes("order")) return "Sure 👍 Please share order details.";
    if (text.includes("restaurant"))
      return "Yes 🍽 We handle full restaurant automation.";

    return "Got it 👍 Our AI is processing your request...";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userText = input;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), type: "user", text: userText },
    ]);

    setInput("");
    setLoading(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, type: "ai", text: getAIReply(userText) },
      ]);
      setLoading(false);
    }, 700);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <section className="w-full min-h-screen bg-black flex items-center justify-center px-3 sm:px-6 py-6 sm:py-10">

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl sm:max-w-3xl lg:max-w-4xl 
                   h-[100dvh] sm:h-[85vh] 
                   bg-zinc-950 border border-green-500/30 
                   rounded-none sm:rounded-2xl 
                   flex flex-col overflow-hidden"
      >

        {/* HEADER */}
        <div className="p-3 sm:p-4 border-b border-green-500/30 bg-green-500/10 shrink-0">
          <h1 className="text-green-400 font-bold text-base sm:text-xl">
            💬 HANEIXS AI WhatsApp Automation
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm">
            AI-powered customer communication system
          </p>
        </div>

        {/* CHAT */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 bg-black pb-24">

          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex ${
                  msg.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-3 sm:px-4 py-2 rounded-xl 
                  max-w-[85%] sm:max-w-[70%] text-xs sm:text-sm shadow-lg ${
                    msg.type === "user"
                      ? "bg-green-600 text-white"
                      : "bg-zinc-800 text-gray-200"
                  }`}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* TYPING */}
          {loading && (
            <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm animate-pulse">
              Haneixs AI is typing
              <span className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* INPUT (FIXED STICKY STYLE) */}
        <div className="p-3 sm:p-4 border-t border-green-500/30 
                        flex gap-2 bg-zinc-950 
                        sticky bottom-0">

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type message..."
            className="flex-1 p-2 sm:p-3 text-sm sm:text-base 
                       rounded-lg bg-zinc-900 text-white 
                       outline-none border border-zinc-700"
          />

          <button
            onClick={sendMessage}
            className="bg-green-600 hover:bg-green-700 
                       px-4 sm:px-6 text-sm sm:text-base 
                       rounded-lg text-white"
          >
            Send
          </button>

        </div>

      </motion.div>
    </section>
  );
};

export default WhatsAppAutomation;