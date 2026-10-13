import React from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { Lock, Mail, User } from "lucide-react";
import { useAppSettings } from "../../context/AppSettingsContext";

export default function RegisterPage() {
  const { theme, toggleTheme } = useAppSettings();

  return (
    <AuthLayout
      theme={theme}
      onToggleTheme={toggleTheme}
      title="Create an account"
      subtitle="Start using FarmTool in minutes."
    >
      <form className="space-y-5">
        {/* Name */}
        <div>
          <label className="text-sm font-semibold text-white/80">
            Full name
          </label>
          <div className="mt-2 relative">
            <User
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
            />
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-12 py-3 font-semibold text-white
                         placeholder:text-white/40 outline-none focus:ring-2 focus:ring-emerald-400/40"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="text-sm font-semibold text-white/80">Email</label>
          <div className="mt-2 relative">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
            />
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-12 py-3 font-semibold text-white
                         placeholder:text-white/40 outline-none focus:ring-2 focus:ring-emerald-400/40"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="text-sm font-semibold text-white/80">
            Password
          </label>
          <div className="mt-2 relative">
            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
            />
            <input
              type="password"
              placeholder="Create a password"
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-12 py-3 font-semibold text-white
                         placeholder:text-white/40 outline-none focus:ring-2 focus:ring-emerald-400/40"
            />
          </div>
        </div>

        {/* terms */}
        <label className="flex items-start gap-3 text-sm text-white/70 font-semibold">
          <input
            type="checkbox"
            className="mt-1 rounded border-white/20 bg-white/10"
          />
          <span>
            I agree to the <b>Terms</b> and <b>Conditions</b>.
          </span>
        </label>

        {/* button */}
        <button
          type="submit"
          className="w-full rounded-2xl py-3 font-extrabold text-white shadow-lg transition
                     bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95"
        >
          Create account
        </button>

        <p className="text-sm text-white/70 text-center pt-2">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-extrabold text-emerald-200 hover:text-emerald-100 transition"
          >
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
