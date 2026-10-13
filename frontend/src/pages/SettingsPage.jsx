import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  Moon,
  Sun,
  Languages,
  User,
  Bell,
  MapPin,
  Save,
  Phone,
  Mail,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppSettings } from "../context/AppSettingsContext";

const CROPS = [
  "Rice",
  "Wheat",
  "Cotton",
  "Sugarcane",
  "Tomato",
  "Potato",
  "Maize",
  "Groundnut",
];

export default function SettingsPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme, lang, setLang } = useAppSettings();

  // demo local profile state (later you can connect with backend)
  const [profile, setProfile] = useState({
    name: "Sai Harini",
    email: "saiharini1001@gmail.com",
    phone: "",
  });

  const [notifications, setNotifications] = useState({
    enabled: true,
    weatherAlerts: true,
    diseaseAlerts: true,
  });

  const [farm, setFarm] = useState({
    location: "Hyderabad, Telangana",
    crops: ["Rice", "Cotato" /* demo */].filter(Boolean),
  });

  const cropSet = useMemo(() => new Set(farm.crops), [farm.crops]);

  function toggleCrop(crop) {
    setFarm((prev) => {
      const exists = prev.crops.includes(crop);
      return {
        ...prev,
        crops: exists ? prev.crops.filter((c) => c !== crop) : [...prev.crops, crop],
      };
    });
  }

  function onSave() {
    // later: send to API
    console.log("SAVE SETTINGS", { profile, notifications, farm, theme, lang });
    alert("✅ Settings saved!");
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* Top */}
      <div className="h-16 border-b border-gray-200 dark:border-white/10 bg-white/70 dark:bg-gray-950/60 backdrop-blur sticky top-0 z-20">
        <div className="h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 font-semibold text-gray-700 dark:text-gray-200 hover:opacity-80 transition"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="text-center">
            <h1 className="text-lg md:text-xl font-black">Settings</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 -mt-0.5">
              Manage your preferences
            </p>
          </div>

          <div className="w-20" />
        </div>
      </div>

      {/* Body */}
      <div className="px-4 sm:px-6 lg:px-10 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* PROFILE CARD */}
          <Card>
            <CardHeader
              icon={User}
              title="Profile"
              desc="Update your account information"
            />

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                icon={User}
                label="Full Name"
                value={profile.name}
                onChange={(v) => setProfile((p) => ({ ...p, name: v }))}
                placeholder="Your name"
              />
              <Field
                icon={Phone}
                label="Phone Number"
                value={profile.phone}
                onChange={(v) => setProfile((p) => ({ ...p, phone: v }))}
                placeholder="Enter phone number"
              />
              <Field
                icon={Mail}
                label="Email"
                value={profile.email}
                onChange={(v) => setProfile((p) => ({ ...p, email: v }))}
                placeholder="Enter email"
              />
            </div>
          </Card>

          {/* THEME CARD */}
          <Card>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white flex items-center justify-center shadow">
                {theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}
              </div>

              <div className="min-w-0">
                <div className="font-extrabold text-lg">Theme</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Switch between light and dark mode
                </div>
              </div>

              <button
                onClick={toggleTheme}
                className="ml-auto px-5 py-2.5 rounded-2xl font-extrabold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95 transition"
              >
                Toggle
              </button>
            </div>
          </Card>

          {/* LANGUAGE CARD */}
          <Card>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white flex items-center justify-center shadow">
                <Languages size={20} />
              </div>

              <div className="min-w-0">
                <div className="font-extrabold text-lg">Language</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Choose your preferred language
                </div>
              </div>

              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="ml-auto rounded-2xl border border-gray-200 bg-white px-4 py-2.5 font-bold outline-none
                           focus:ring-2 focus:ring-emerald-400/30
                           dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="te">Telugu</option>
              </select>
            </div>
          </Card>

          {/* NOTIFICATIONS */}
          <Card>
            <CardHeader
              icon={Bell}
              title="Notification Settings"
              desc="Control what notifications you receive"
            />

            <div className="mt-6 space-y-4">
              <ToggleRow
                title="Enable Notifications"
                desc="Receive all notifications"
                checked={notifications.enabled}
                onChange={(v) =>
                  setNotifications((n) => ({ ...n, enabled: v }))
                }
              />
              <ToggleRow
                title="Weather Alerts"
                desc="Get weather warnings"
                checked={notifications.weatherAlerts}
                onChange={(v) =>
                  setNotifications((n) => ({ ...n, weatherAlerts: v }))
                }
                disabled={!notifications.enabled}
              />
              <ToggleRow
                title="Disease Alerts"
                desc="Get disease detection alerts"
                checked={notifications.diseaseAlerts}
                onChange={(v) =>
                  setNotifications((n) => ({ ...n, diseaseAlerts: v }))
                }
                disabled={!notifications.enabled}
              />
            </div>
          </Card>

          {/* FARM DETAILS */}
          <Card>
            <CardHeader
              icon={MapPin}
              title="Farm Details"
              desc="Configure your farm information"
            />

            <div className="mt-6">
              <label className="text-sm font-extrabold text-gray-900 dark:text-white">
                Farm Location
              </label>
              <input
                value={farm.location}
                onChange={(e) =>
                  setFarm((f) => ({ ...f, location: e.target.value }))
                }
                placeholder="e.g., Hyderabad, Telangana"
                className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 font-semibold outline-none
                           focus:ring-2 focus:ring-emerald-400/30
                           dark:border-white/10 dark:bg-white/5 dark:text-white"
              />

              <div className="mt-6">
                <div className="font-extrabold">Primary Crops</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Select crops you grow
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {CROPS.map((c) => {
                    const selected = cropSet.has(c);
                    return (
                      <button
                        key={c}
                        onClick={() => toggleCrop(c)}
                        className={`px-4 py-2 rounded-full border font-bold transition
                          ${
                            selected
                              ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white border-transparent shadow"
                              : "bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100 dark:bg-white/5 dark:text-white dark:border-white/10 dark:hover:bg-white/10"
                          }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>

          {/* SAVE */}
          <button
            onClick={onSave}
            className="w-full rounded-3xl py-4 font-black text-white text-lg shadow-lg transition
                       bg-gradient-to-r from-emerald-600 to-cyan-600 hover:opacity-95
                       flex items-center justify-center gap-3"
          >
            <Save size={20} />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- UI Components ---------------- */

function Card({ children }) {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm
                    dark:border-white/10 dark:bg-gray-950/60 dark:shadow-none">
      {children}
    </div>
  );
}

function CardHeader({ icon: Icon, title, desc }) {
  return (
    <div className="flex items-start gap-4">
      <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white flex items-center justify-center shadow">
        <Icon size={20} />
      </div>
      <div>
        <div className="font-extrabold text-lg">{title}</div>
        <div className="text-sm text-gray-600 dark:text-gray-300">{desc}</div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="text-sm font-extrabold text-gray-900 dark:text-white">
        {label}
      </label>
      <div className="mt-2 relative">
        <Icon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-gray-200 bg-white px-11 py-3 font-semibold outline-none
                     focus:ring-2 focus:ring-emerald-400/30
                     dark:border-white/10 dark:bg-white/5 dark:text-white"
        />
      </div>
    </div>
  );
}

function ToggleRow({ title, desc, checked, onChange, disabled }) {
  return (
    <div
      className={`flex items-center justify-between gap-4 rounded-3xl border px-5 py-4
      ${
        disabled
          ? "border-gray-200 bg-gray-50 opacity-60 dark:border-white/10 dark:bg-white/5"
          : "border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-white/5"
      }`}
    >
      <div>
        <div className="font-extrabold text-gray-900 dark:text-white">
          {title}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-300">{desc}</div>
      </div>

      <button
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`w-14 h-8 rounded-full relative transition border
        ${
          checked
            ? "bg-emerald-500 border-emerald-500"
            : "bg-gray-200 border-gray-300 dark:bg-white/10 dark:border-white/10"
        }`}
      >
        <span
          className={`absolute top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-white shadow transition
          ${checked ? "left-7" : "left-1"}`}
        />
      </button>
    </div>
  );
}
