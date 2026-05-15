import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="relative w-full min-h-screen bg-black text-white flex items-center justify-center overflow-hidden px-6 pt-32 pb-16">
      {/* BACKGROUND GLOW */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/10 blur-3xl rounded-full" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-green-500/10 blur-3xl rounded-full" />

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md mx-auto bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-2xl"
      >

        {/* LOGO */}
        <div className="flex flex-col items-center text-center">

          <div className="w-20 h-20 rounded-3xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
            <ShieldCheck className="text-green-400" size={40} />
          </div>

          <h1 className="text-4xl font-bold mt-6">
            Hanexis AI
          </h1>

          <p className="text-gray-400 mt-3">
            Login to your AI automation workspace
          </p>
        </div>

        {/* FORM */}
        <form className="mt-10 space-y-5">

          {/* EMAIL */}
          <div>
            <label className="text-sm text-gray-400">
              Business Email
            </label>

            <input
              type="email"
              placeholder="you@company.com"
              className="w-full mt-2 bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-green-500 transition"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-gray-400">
              Password
            </label>

            <div className="relative mt-2">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 pr-14 outline-none focus:border-green-500 transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400 hover:text-white transition"
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>
          </div>

          {/* OPTIONS */}
          <div className="flex items-center justify-between text-sm">

            <label className="flex items-center gap-2 text-gray-400">
              <input type="checkbox" />
              Remember me
            </label>

            <button
              type="button"
              className="text-green-400 hover:text-green-300 transition"
            >
              Forgot Password?
            </button>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-400 text-black py-4 rounded-xl font-semibold transition duration-300 hover:shadow-[0px_0px_40px_rgba(34,197,94,0.35)]"
          >
            Login
          </button>

        </form>

        {/* FOOTER */}
        <div className="mt-8 text-center text-gray-500 text-sm">

          Don’t have an account?

          <Link
            to="/register"
            className="text-green-400 ml-1 hover:text-green-300 transition"
          >
            Register
          </Link>

        </div>

      </motion.div>

    </section>
  );
};

export default Login;