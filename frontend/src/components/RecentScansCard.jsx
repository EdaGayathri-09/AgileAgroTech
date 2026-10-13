import React from "react";
import ImageWithFallback from "./ImageWithFallback";

function cap(str = "") {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export default function RecentScansCard() {
  const scans = [
    {
      crop: "Tomato",
      status: "Healthy",
      pill: "healthy",
      img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=200&q=80",
    },
    {
      crop: "Tomato",
      status: "Early Blight",
      pill: "moderate",
      img: "https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?auto=format&fit=crop&w=200&q=80",
    },
    {
      crop: "Cotton",
      status: "Healthy",
      pill: "healthy",
      img: "https://images.unsplash.com/photo-1518976024611-488c7a939ff9?auto=format&fit=crop&w=200&q=80",
    },
    {
      crop: "Rice",
      status: "Healthy",
      pill: "healthy",
      img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=200&q=80",
    },
  ];

  return (
    <div
      className="rounded-[28px] border border-gray-200 bg-white shadow-sm overflow-hidden
                 dark:border-white/10 dark:bg-gray-950/50"
    >
      {/* Header */}
      <div className="px-7 py-6 flex items-center justify-between">
        <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">
          Recent Scans
        </h3>
        <button className="text-emerald-600 dark:text-emerald-300 font-bold hover:opacity-80 transition">
          View All →
        </button>
      </div>

      {/* List */}
      <div className="px-4 pb-5">
        <div className="space-y-2">
          {scans.map((s, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition
                ${
                  idx === 1
                    ? "bg-gray-50 dark:bg-white/5"
                    : "hover:bg-gray-50 dark:hover:bg-white/5"
                }
              `}
            >
              {/* ✅ Image always visible */}
              <ImageWithFallback
                src={s.img}
                alt={s.crop}
                fallbackText={s.crop?.[0] ?? "F"}
                className="h-14 w-14 rounded-2xl object-cover bg-gray-100 dark:bg-white/10 shrink-0"
              />

              <div className="min-w-0">
                <div className="text-lg font-extrabold text-gray-900 dark:text-white">
                  {cap(s.crop)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {s.status}
                </div>
              </div>

              {/* Pill */}
              <div className="ml-auto">
                {s.pill === "healthy" ? (
                  <span
                    className="px-4 py-2 rounded-full text-sm font-extrabold border
                               bg-emerald-50 text-emerald-700 border-emerald-200
                               dark:bg-emerald-400/10 dark:text-emerald-200 dark:border-emerald-400/20"
                  >
                    Healthy
                  </span>
                ) : (
                  <span
                    className="px-4 py-2 rounded-full text-sm font-extrabold border
                               bg-yellow-50 text-yellow-700 border-yellow-200
                               dark:bg-yellow-400/10 dark:text-yellow-200 dark:border-yellow-400/20"
                  >
                    Moderate
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
