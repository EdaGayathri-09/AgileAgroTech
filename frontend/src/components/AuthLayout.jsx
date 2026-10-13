import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Moon, Sun } from "lucide-react";

export default function AuthLayout({
  theme,
  onToggleTheme,
  title,
  subtitle,
  children,
}) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen text-white overflow-hidden">
      {/* Same exact background as landing */}
      <div className="fixed inset-0 -z-10 farmtool-bg">
        {/* glow blobs */}
        <div className="absolute -top-44 -left-44 h-[520px] w-[520px] rounded-full bg-cyan-400/14 blur-3xl" />
        <div className="absolute top-24 -right-56 h-[640px] w-[640px] rounded-full bg-emerald-400/12 blur-3xl" />

        {/* ✅ reduced yellow */}
        <div className="absolute -bottom-56 left-1/3 h-[720px] w-[720px] rounded-full bg-yellow-300/06 blur-3xl" />

        {/* dotted overlay */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* TOP BAR */}
      <div className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Brand (ONLY place with yellow touch ✅) */}
        <div className="text-center select-none">
          <div className="text-xl md:text-2xl font-black tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-emerald-200 to-yellow-200 drop-shadow">
              FarmTool
            </span>
          </div>
          <div className="text-[10px] md:text-xs tracking-[0.28em] uppercase text-white/60">
            smart cultivation
          </div>
        </div>

        {/* toggle */}
        <button
          onClick={onToggleTheme}
          className="h-11 w-11 rounded-full border border-white/20 bg-white/10 hover:bg-white/15
                     flex items-center justify-center text-white transition"
          title="Toggle theme"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {/* BODY */}
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* LEFT PANEL with IMAGE */}
          <div className="hidden lg:flex relative overflow-hidden rounded-[34px] border border-white/10 bg-white/5 backdrop-blur-xl">
            {/* background image */}
            <div
              className="absolute inset-0 bg-cover bg-center scale-105"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=2000&q=80)",
              }}
            />

            {/* dark overlay for theme */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/85 via-black/55 to-cyan-950/25" />

            {/* glow */}
            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-emerald-400/12 blur-3xl" />

            <div className="relative p-10 flex flex-col justify-between w-full">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-white/80">
                  AI powered • Secure access
                </div>

                <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white leading-[1.1]">
                  Access your
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 to-cyan-200">
                    smart dashboard
                  </span>
                </h2>

                <p className="mt-4 text-white/70 leading-relaxed max-w-md">
                  Login to manage farms, monitor crops, check weather alerts,
                  and get AI recommendations.
                </p>
              </div>

              <div className="text-sm text-white/60">
                FarmTool • Modern Agriculture Platform
              </div>
            </div>
          </div>

          {/* FORM CARD */}
          <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 md:p-10">
            {/* card glow */}
            <div className="absolute -top-20 -right-24 h-64 w-64 rounded-full bg-cyan-400/12 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />

            <div className="relative">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 to-cyan-200">
                  {title}
                </span>
              </h1>

              <p className="mt-3 text-white/70">{subtitle}</p>

              <div className="mt-8">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
