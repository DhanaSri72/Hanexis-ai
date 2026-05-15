import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { name: "Solutions", path: "/solutions" },
    { name: "Industries", path: "/industries" },
    { name: "Features", path: "/features" },
    { name: "Pricing", path: "/pricing" },
    { name: "Docs", path: "/docs" },
  ];

  return (
    
    <nav className="fixed top-3 left-3 right-3 mx-auto z-50 max-w-7xl">
      
      <div className="relative flex items-center justify-between w-full rounded-2xl border border-slate-800 bg-black/80 backdrop-blur-xl px-3 py-2.5 sm:px-5 sm:py-3 text-white box-border">

        {/* Logo Element */}
        <button
          onClick={() => {
            navigate("/");
            setTimeout(() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }, 50);
          }}
          className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 justify-start"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            className="flex-shrink-0"
          >
            <circle cx="4.706" cy="16" r="4.706" fill="#D9D9D9" />
            <circle cx="16.001" cy="4.706" r="4.706" fill="#D9D9D9" />
            <circle cx="16.001" cy="27.294" r="4.706" fill="#D9D9D9" />
            <circle cx="27.294" cy="16" r="4.706" fill="#D9D9D9" />
          </svg>

          <span className="text-xs sm:text-base font-semibold truncate block">
            Hanexis AI
          </span>
        </button>

        {/* Desktop Menu Layout */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 flex-1 justify-center">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="relative overflow-hidden h-6 group"
            >
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                {item.name}
              </span>

              <span className="absolute top-full left-0 block transition-transform duration-300 group-hover:-translate-y-full">
                {item.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Desktop Access Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/contact"
            className="rounded-full border border-slate-700 px-4 py-2 font-medium transition hover:bg-slate-900"
          >
            Contact
          </Link>

          <Link
            to="/login"
            className="rounded-full bg-white px-4 py-2 font-medium text-black transition hover:bg-slate-100"
          >
            Login
          </Link>
        </div>

        {/* Mobile Toggle Trigger (Hamburger) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-slate-800 bg-white/5 select-none ml-2"
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>

        
        <div
          className={`absolute inset-x-0 top-full mt-3 w-full rounded-2xl border border-slate-800 bg-black/95 backdrop-blur-xl p-5 md:hidden transition-all duration-300 ${
            menuOpen
              ? "visible opacity-100 translate-y-0"
              : "invisible opacity-0 -translate-y-2"
          }`}
        >
          <div className="flex flex-col gap-4 text-center w-full box-border">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-slate-200 hover:text-white transition py-1"
              >
                {item.name}
              </Link>
            ))}

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-slate-700 px-5 py-2.5 text-sm transition hover:bg-slate-900 block w-full box-border"
            >
              Contact
            </Link>

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-slate-100 block w-full box-border"
            >
              Login
            </Link>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;