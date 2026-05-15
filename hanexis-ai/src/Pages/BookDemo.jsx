import React from "react";

const BookDemo = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center pt-32 px-6">
      <div className="max-w-3xl w-full bg-zinc-950 border border-zinc-800 rounded-3xl p-10">

        <h1 className="text-5xl font-bold">
          Book AI Demo
        </h1>

        <p className="text-gray-400 mt-4">
          Schedule a live demo of Hanexis AI automation platform.
        </p>

        <form className="mt-10 space-y-5">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-green-500"
          />

          <input
            type="email"
            placeholder="Business Email"
            className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-green-500"
          />

          <input
            type="text"
            placeholder="Company Name"
            className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-green-500"
          />

          <textarea
            rows="5"
            placeholder="Tell us about your business automation needs..."
            className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-green-500"
          />

          <button className="w-full bg-green-500 hover:bg-green-400 text-black py-4 rounded-xl font-semibold transition">
            Schedule Demo
          </button>

        </form>

      </div>
    </div>
  );
};

export default BookDemo;