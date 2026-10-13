import React from "react";

export default function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div
      className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-lg hover:shadow-xl transition
                 dark:border-white/10 dark:bg-gray-950/60 dark:shadow-none dark:hover:bg-white/5"
    >
      <div
        className="h-14 w-14 rounded-2xl flex items-center justify-center
                   bg-gradient-to-br from-emerald-50 to-cyan-50
                   dark:from-emerald-400/10 dark:to-cyan-400/10"
      >
        <Icon className="text-emerald-700 dark:text-emerald-200" size={26} />
      </div>

      <h3 className="mt-6 text-xl font-extrabold text-gray-900 dark:text-white">
        {title}
      </h3>

      <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
        {desc}
      </p>

      <div className="mt-6 h-[2px] w-10 bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-70 group-hover:w-16 transition-all" />
    </div>
  );
}
