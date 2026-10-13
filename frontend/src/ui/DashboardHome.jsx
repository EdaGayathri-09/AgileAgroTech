import React from "react";
import {
  CloudSun,
  Wind,
  Droplets,
  ThermometerSun,
  Bug,
  Leaf,
  Sprout,
  LineChart,
  Sparkles,
  ScanSearch,
} from "lucide-react";

export default function DashboardHome({ onChangeActive }) {
  // Read scans from localStorage
  const scans = JSON.parse(
    localStorage.getItem("farmtool_scans") || "[]"
  );

  // Only today's scans
  const today = new Date().toDateString();

  const todaysScans = scans.filter(
    (s) => new Date(s.time).toDateString() === today
  );

  // Keep only last 6 scans
  const recentScans = todaysScans.slice(0, 6);

  // Summary counts for crop health overview
  const counts = recentScans.reduce(
    (acc, s) => {
      if (s.severity === "Healthy") acc.healthy += 1;
      else if (s.severity === "Moderate") acc.moderate += 1;
      else if (s.severity === "At Risk") acc.risk += 1;
      else if (s.severity === "Unhealthy") acc.unhealthy += 1;

      return acc;
    },
    {
      healthy: 0,
      moderate: 0,
      risk: 0,
      unhealthy: 0,
    }
  );

  // Total scans used for graph
  const totalHealthScans =
    counts.healthy +
    counts.moderate +
    counts.risk +
    counts.unhealthy;

  // Clear today's scans
  function handleClearTodayScans() {
    const all = JSON.parse(
      localStorage.getItem("farmtool_scans") || "[]"
    );

    const todayStr = new Date().toDateString();

    const remaining = all.filter(
      (s) => new Date(s.time).toDateString() !== todayStr
    );

    localStorage.setItem(
      "farmtool_scans",
      JSON.stringify(remaining)
    );

    onChangeActive?.("dashboard");
  }

  return (
    <div className="space-y-10">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
          Welcome Back
          👋
        </h1>

        <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg">
          Here's what's happening with your crops today.
        </p>
      </div>

      {/* =================================================
          WEATHER + QUICK ACTIONS
      ================================================= */}

      <section className="space-y-6">

        {/* =================================================
            WEATHER CARD
        ================================================= */}

        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-cyan-600 to-emerald-500 text-white shadow-lg">

          <div className="absolute inset-0 opacity-20">
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/20 blur-3xl" />

            <div className="absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-black/20 blur-3xl" />
          </div>

          <div className="relative p-7 md:p-9">

            <div className="flex items-start justify-between gap-6">

              <div>

                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-extrabold tracking-wide">
                  <Sparkles size={14} />
                  LIVE WEATHER
                </div>

                <p className="mt-5 font-semibold text-white/90 text-sm">
                  Weather Today
                </p>

                <p className="text-6xl md:text-7xl font-black mt-3 leading-none">
                  28°
                </p>

                <p className="text-white/90 font-semibold mt-2 text-base md:text-lg">
                  Hyderabad, India
                </p>

              </div>

              <div className="shrink-0">
                <div className="h-16 w-16 md:h-20 md:w-20 rounded-3xl bg-white/15 flex items-center justify-center">
                  <CloudSun size={42} className="opacity-95" />
                </div>
              </div>

            </div>

            <div className="mt-8 h-px w-full bg-white/20" />

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">

              <MiniWeather
                icon={Droplets}
                label="Humidity"
                value="72%"
              />

              <MiniWeather
                icon={Wind}
                label="Wind"
                value="12 km/h"
              />

              <MiniWeather
                icon={ThermometerSun}
                label="Feels like"
                value="30°"
              />

            </div>

          </div>
        </div>

        {/* =================================================
            QUICK ACTIONS
        ================================================= */}

        <div className="rounded-[32px] border border-gray-200 bg-white dark:border-white/10 dark:bg-gray-950/60 shadow-sm p-6 md:p-7">

          <div className="flex items-center justify-between gap-6">

            <div>
              <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 dark:text-white">
                Quick Actions
              </h2>

              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                Jump directly into crop health and AI tools.
              </p>
            </div>

          </div>

          {/* =================================================
              QUICK ACTION CARDS
          ================================================= */}

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Disease Detection */}

            <QuickAction
              icon={Bug}
              title="Disease Detection"
              desc="Scan crop leaf and detect disease"
              iconBg="bg-gradient-to-br from-rose-500 to-red-500"
              onClick={() =>
                onChangeActive?.("crop-disease")
              }
            />

            {/* Weed Detection */}

            <QuickAction
              icon={Leaf}
              title="Weed Detection"
              desc="Identify weeds in your farm"
              iconBg="bg-gradient-to-br from-emerald-500 to-lime-500"
              onClick={() =>
                onChangeActive?.("crop-weed")
              }
            />

            {/* Fertilizer Recommendation */}

            <QuickAction
              icon={Sprout}
              title="Fertilizer Recommendation"
              desc="Get the best fertilizer for your crop"
              iconBg="bg-gradient-to-br from-emerald-500 to-cyan-500"
              onClick={() =>
                onChangeActive?.("crop-fertilizer")
              }
            />

            {/* Crop Yield Prediction */}

            <QuickAction
              icon={LineChart}
              title="Crop Yield Prediction"
              desc="Predict the expected crop yield"
              iconBg="bg-gradient-to-br from-blue-500 to-indigo-500"
              onClick={() =>
                onChangeActive?.("crop-yield")
              }
            />

          </div>
        </div>

      </section>

      {/* =================================================
          RECENT SCANS
      ================================================= */}

      <div className="rounded-[32px] border border-gray-200 bg-white dark:border-white/10 dark:bg-gray-950/60 shadow-sm p-6 md:p-7">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 dark:text-white">
              Recent Scans
            </h2>

            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
              Latest results from disease/weed scans.
            </p>

          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={handleClearTodayScans}
              className="text-sm font-extrabold text-red-600 dark:text-red-400 hover:opacity-80"
            >
              Clear
            </button>

            <button
              className="text-sm font-extrabold text-emerald-700 dark:text-emerald-300 hover:opacity-80"
            >
              View All →
            </button>

          </div>

        </div>

        {recentScans.length === 0 ? (

          <div className="mt-6 rounded-[28px] border border-dashed border-gray-300 dark:border-white/15 bg-gray-50 dark:bg-white/5 p-10 text-center">

            <div className="mx-auto h-14 w-14 rounded-3xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow">
              <ScanSearch size={26} />
            </div>

            <p className="mt-5 font-extrabold text-gray-900 dark:text-white text-lg">
              Recent scans empty
            </p>

            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 max-w-md mx-auto">
              After scanning, your crop images and reports will appear here.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">

              <button
                onClick={() =>
                  onChangeActive?.("crop-disease")
                }
                className="px-6 py-3 rounded-2xl font-extrabold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95 transition shadow"
              >
                Start First Scan
              </button>

              <button
                onClick={() =>
                  onChangeActive?.("ai")
                }
                className="px-6 py-3 rounded-2xl font-extrabold border border-gray-200 bg-white hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 transition"
              >
                Ask AI
              </button>

            </div>

          </div>

        ) : (

          <div className="mt-6 space-y-3">

            {recentScans.map((s) => (

              <div
                key={s.id}
                className="rounded-3xl border border-gray-200 bg-gray-50 dark:bg-white/5 dark:border-white/10 p-5"
              >

                <div className="flex items-start justify-between gap-6">

                  <div>

                    <div className="text-sm font-extrabold text-gray-900 dark:text-white">
                      {s.type} • {s.crop}
                    </div>

                    <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                      Result: <b>{s.result}</b>
                    </div>

                  </div>

                  <div className="text-sm font-extrabold text-gray-700 dark:text-gray-200">
                    {s.severity}
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      {/* =================================================
          CROP HEALTH OVERVIEW
      ================================================= */}

      <div className="rounded-[32px] border border-gray-200 bg-white dark:border-white/10 dark:bg-gray-950/60 shadow-sm p-6 md:p-7">

        <div>

          <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 dark:text-white">
            Crop Health Overview
          </h2>

          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Summary based on your scan results.
          </p>

        </div>

        {totalHealthScans > 0 && (

          <div className="mt-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-8">

            <div className="w-full md:w-auto flex items-center justify-center">

              <DonutChart
                total={totalHealthScans}
                healthy={counts.healthy}
                moderate={counts.moderate}
                risk={counts.risk}
                unhealthy={counts.unhealthy}
              />

            </div>

            <div className="w-full md:w-[320px] space-y-3">

              <SmallLegend
                label="Healthy"
                value={counts.healthy}
                color="bg-emerald-500"
              />

              <SmallLegend
                label="Moderate"
                value={counts.moderate}
                color="bg-amber-500"
              />

              <SmallLegend
                label="At Risk"
                value={counts.risk}
                color="bg-rose-500"
              />

              <SmallLegend
                label="Unhealthy"
                value={counts.unhealthy}
                color="bg-red-700"
              />

            </div>

          </div>

        )}

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-4 gap-4">

          <Legend
            label="Healthy"
            value={counts.healthy}
            color="bg-emerald-500"
          />

          <Legend
            label="Moderate"
            value={counts.moderate}
            color="bg-amber-500"
          />

          <Legend
            label="At Risk"
            value={counts.risk}
            color="bg-rose-500"
          />

          <Legend
            label="Unhealthy"
            value={counts.unhealthy}
            color="bg-red-700"
          />

        </div>

        <div className="mt-6 text-sm text-gray-600 dark:text-gray-300">
          Total scans today: <b>{recentScans.length}</b>
        </div>

      </div>

    </div>
  );
}

/* =====================================================
   MINI WEATHER
===================================================== */

function MiniWeather({ icon: Icon, label, value }) {
  return (
    <div className="rounded-3xl bg-white/12 border border-white/20 px-5 py-4">

      <div className="flex items-center gap-2 text-white/95">

        <Icon size={16} />

        <span className="text-xs font-extrabold tracking-wide">
          {label}
        </span>

      </div>

      <div className="mt-2 text-lg font-black">
        {value}
      </div>

    </div>
  );
}

/* =====================================================
   QUICK ACTION
===================================================== */

function QuickAction({
  icon: Icon,
  title,
  desc,
  onClick,
  iconBg,
}) {
  return (
    <button
      onClick={onClick}
      className="group rounded-3xl border border-gray-200 bg-gray-50 dark:bg-white/5 dark:border-white/10 p-5 hover:shadow-md hover:-translate-y-[1px] transition text-left"
    >

      <div className="flex items-start gap-4">

        <div
          className={`h-12 w-12 rounded-2xl ${iconBg} text-white flex items-center justify-center shadow`}
        >
          <Icon size={22} />
        </div>

        <div className="min-w-0">

          <div className="font-extrabold text-gray-900 dark:text-white text-base">
            {title}
          </div>

          <div className="mt-1 text-sm text-gray-600 dark:text-gray-300 leading-snug">
            {desc}
          </div>

        </div>

      </div>

      <div className="mt-4 text-sm font-extrabold text-emerald-700 dark:text-emerald-300 opacity-0 group-hover:opacity-100 transition">
        Open →
      </div>

    </button>
  );
}

/* =====================================================
   LEGEND
===================================================== */

function Legend({ label, value, color }) {
  return (
    <div className="rounded-3xl border border-gray-200 bg-gray-50 dark:bg-white/5 dark:border-white/10 p-5">

      <div className="flex items-center gap-3">

        <span className={`h-3 w-3 rounded-full ${color}`} />

        <span className="font-bold text-gray-600 dark:text-gray-300">
          {label}
        </span>

      </div>

      <div className="mt-2 text-3xl font-black text-gray-900 dark:text-white">
        {value}
      </div>

    </div>
  );
}

/* =====================================================
   SMALL LEGEND
===================================================== */

function SmallLegend({ label, value, color }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-gray-200 bg-gray-50 dark:bg-white/5 dark:border-white/10 px-4 py-3">

      <div className="flex items-center gap-3">

        <span className={`h-3 w-3 rounded-full ${color}`} />

        <span className="font-extrabold text-sm text-gray-800 dark:text-gray-100">
          {label}
        </span>

      </div>

      <div className="font-black text-gray-900 dark:text-white">
        {value}
      </div>

    </div>
  );
}

/* =====================================================
   DONUT CHART
===================================================== */

function DonutChart({
  total,
  healthy,
  moderate,
  risk,
  unhealthy,
}) {
  const size = 220;
  const stroke = 18;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const segments = [
    {
      value: healthy,
      color: "#10b981",
    },
    {
      value: moderate,
      color: "#f59e0b",
    },
    {
      value: risk,
      color: "#f43f5e",
    },
    {
      value: unhealthy,
      color: "#b91c1c",
    },
  ].filter((s) => s.value > 0);

  let offset = 0;

  return (
    <div
      className="relative"
      style={{
        width: size,
        height: size,
      }}
    >

      <svg
        width={size}
        height={size}
        className="-rotate-90"
      >

        {/* Background track */}

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="rgba(148,163,184,0.25)"
          strokeWidth={stroke}
        />

        {segments.map((seg, i) => {

          const dash =
            (seg.value / total) * circumference;

          const gap = circumference - dash;

          const dashArray = `${dash} ${gap}`;

          const dashOffset = -offset;

          offset += dash;

          return (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={seg.color}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
            />
          );
        })}

      </svg>

      {/* Center total */}

      <div className="absolute inset-0 flex flex-col items-center justify-center">

        <div className="text-xs font-extrabold text-gray-500 dark:text-gray-400">
          Total Scans
        </div>

        <div className="text-3xl font-black text-gray-900 dark:text-white">
          {total}
        </div>

      </div>

    </div>
  );
}