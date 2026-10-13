import React from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { Lock, Mail } from "lucide-react";
import { useAppSettings } from "../../context/AppSettingsContext";

export default function LoginPage() {
  const { theme, toggleTheme } = useAppSettings();
  const navigate = useNavigate();

  return (
    <AuthLayout
      theme={theme}
      onToggleTheme={toggleTheme}
      title="Welcome back"
      subtitle="Login to continue using FarmTool."
    >
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/dashboard");
        }}
      >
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
          <label className="text-sm font-semibold text-white/80">Password</label>
          <div className="mt-2 relative">
            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
            />
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-12 py-3 font-semibold text-white
                         placeholder:text-white/40 outline-none focus:ring-2 focus:ring-emerald-400/40"
            />
          </div>
        </div>

        {/* row */}
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-white/70 font-semibold">
            <input
              type="checkbox"
              className="rounded border-white/20 bg-white/10"
            />
            Remember me
          </label>

          <button
            type="button"
            className="font-semibold text-emerald-200 hover:text-emerald-100 transition"
          >
            Forgot password?
          </button>
        </div>

        {/* button */}
        <button
          type="submit"
          className="w-full rounded-2xl py-3 font-extrabold text-white shadow-lg transition
                     bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95"
        >
          Login
        </button>

        {/* divider */}
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-white/50 font-semibold">or</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        {/* social */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            className="rounded-2xl border border-white/10 bg-white/10 py-3 font-semibold text-white/85 hover:bg-white/15 transition"
          >
            Continue with Google
          </button>
          <button
            type="button"
            className="rounded-2xl border border-white/10 bg-white/10 py-3 font-semibold text-white/85 hover:bg-white/15 transition"
          >
            Continue with Apple
          </button>
        </div>

        <p className="text-sm text-white/70 text-center pt-2">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="font-extrabold text-emerald-200 hover:text-emerald-100 transition"
          >
            Create one
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

