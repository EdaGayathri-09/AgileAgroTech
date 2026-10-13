import React, { useEffect, useRef, useState } from "react";
import { Bell, Moon, Sun, Settings, LogOut } from "lucide-react";
import { useAppSettings } from "../context/AppSettingsContext";
import { useNavigate } from "react-router-dom";

export default function TopHeader({ pageTitle = "Dashboard" }) {
  const { theme, toggleTheme } = useAppSettings();
  const [openProfile, setOpenProfile] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenProfile(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="relative z-50 h-16 border-b border-gray-200 dark:border-white/10 bg-white/70 dark:bg-gray-950/60 backdrop-blur">
      <div className="h-full px-4 sm:px-6 lg:px-10 flex items-center gap-4">
        {/* ✅ LEFT: Page title */}
        <div className="flex-1 min-w-0">
          <h2 className="text-lg md:text-xl font-black text-gray-900 dark:text-white truncate">
            {pageTitle}
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            FarmTool Dashboard
          </p>
        </div>

        {/* RIGHT icons */}
        <div className="flex items-center gap-3">
          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="h-11 w-11 rounded-2xl border border-gray-200 hover:bg-gray-50
                     dark:border-white/10 dark:hover:bg-white/5 flex items-center justify-center"
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Notifications */}
          <button
            className="h-11 w-11 rounded-2xl border border-gray-200 hover:bg-gray-50
                       dark:border-white/10 dark:hover:bg-white/5 flex items-center justify-center"
            title="Notifications"
          >
            <Bell size={18} />
          </button>

          {/* Profile */}
          <div ref={menuRef} className="relative">
            <button
              onClick={() => setOpenProfile((v) => !v)}
              className="h-11 w-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white
                         font-black shadow flex items-center justify-center"
              title="Profile"
            >
              S
            </button>

            {openProfile && (
              <div
                className="absolute right-0 mt-3 w-64 rounded-3xl border border-gray-200 bg-white shadow-lg overflow-hidden
                           dark:border-white/10 dark:bg-gray-950 z-[60]"
              >
                <div className="p-4">
                  <div className="font-black text-gray-900 dark:text-white">
                    Sai Harini
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    saiharini1001@gmail.com
                  </div>
                </div>

                <div className="border-t border-gray-100 dark:border-white/10" />

                {/* Settings */}
                <button
                  onClick={() => {
                    setOpenProfile(false);
                    navigate("/settings");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-50
                             dark:text-gray-200 dark:hover:bg-white/5"
                >
                  <Settings size={18} />
                  Settings
                </button>

                {/* ✅ Logout (RED) */}
                <button
                  onClick={() => {
                    setOpenProfile(false);
                    // TODO: add logout logic later (clear token, etc.)
                    navigate("/login");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 font-semibold text-rose-600 hover:bg-rose-50
                             dark:text-rose-400 dark:hover:bg-rose-500/10"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
