import React from "react";

export default function FarmToolLogo({ size = 44 }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 shadow-lg flex items-center justify-center"
    >
      <svg
        width={size * 0.62}
        height={size * 0.62}
        viewBox="0 0 64 64"
        fill="none"
      >
        {/* shield */}
        <path
          d="M32 8c10 6 18 6 18 6v18c0 16-10 22-18 24-8-2-18-8-18-24V14s8 0 18-6Z"
          fill="rgba(255,255,255,0.95)"
        />
        {/* leaf inside */}
        <path
          d="M42 22c-12 0-18 6-20 20 14-2 20-8 20-20Z"
          fill="url(#leafg)"
        />
        <path
          d="M25 40c6-6 11-10 17-13"
          stroke="rgba(0,0,0,0.18)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        <defs>
          <linearGradient id="leafg" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#10b981" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
