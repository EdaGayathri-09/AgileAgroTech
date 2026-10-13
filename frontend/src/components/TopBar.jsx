import React from "react";
import { Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";

export default function TopBar({ theme, onToggleTheme, t, onOpenLanguages }) {
  return (
    <div className="absolute top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-6 py-6 relative">
        {/* Left brand */}
        <a href="#" className="select-none absolute left-6 top-6">
          <div className="text-2xl md:text-3xl font-black tracking-tight leading-none">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-emerald-200 to-yellow-200 drop-shadow">
              FarmTool
            </span>
          </div>
          <div className="mt-1 text-[11px] md:text-xs text-white/70 tracking-[0.28em] uppercase">
            smart cultivation
          </div>
        </a>

        {/* CENTER links */}
        <div className="hidden md:flex justify-center">
          <div className="flex items-center gap-5 text-white/85 font-semibold">
            <a href="#features" className="hover:text-white transition">
              {t.top.features}
            </a>

            <span className="text-white/40">•</span>

            <button onClick={onOpenLanguages} className="hover:text-white transition">
              {t.top.languages}
            </button>

            <span className="text-white/40">•</span>

            <a href="#about" className="hover:text-white transition">
              {t.top.about}
            </a>
          </div>
        </div>

        {/* Right buttons */}
        <div className="absolute right-6 top-6 flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            className="h-11 w-11 rounded-full border border-white/20 bg-white/10 hover:bg-white/15
                       flex items-center justify-center text-white transition"
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Login */}
          <Link
            to="/login"
            className="hidden sm:inline-flex items-center justify-center h-11 px-5 rounded-full
                       border border-white/30 bg-white/10 hover:bg-white/15 text-white font-semibold transition"
          >
            Log In
          </Link>

          {/* Register */}
          <Link
            to="/register"
            className="inline-flex items-center justify-center h-11 px-5 rounded-full
                       bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95
                       text-white font-extrabold shadow-lg transition"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
