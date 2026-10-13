import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  LayoutDashboard,
  Activity,
  Bot,
  ChevronLeft,
  ChevronRight,
  ChevronDown,

  // Crop Health icons
  Bug,
  Leaf,
  Sprout,
  LineChart,

  // Settings/Admin
  Settings,
  ShieldCheck,
} from "lucide-react";

import FarmToolLogo from "../components/FarmToolLogo";


export default function Sidebar({
  collapsed,
  onToggle,
  active,
  onChangeActive,
}) {

  const [openCropHealth, setOpenCropHealth] = useState(true);


  // =====================================================
  // MAIN NAVIGATION
  // =====================================================

  const nav = useMemo(
    () => [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
      },

      {
        id: "ai",
        label: "AI Assistant",
        icon: Bot,
      },
    ],
    []
  );


  // =====================================================
  // CROP HEALTH SUB-MENU
  // =====================================================

  const cropSub = useMemo(
    () => [
      {
        id: "disease",
        label: "Disease Detection",
        icon: Bug,
      },

      {
        id: "weed",
        label: "Weed Detection",
        icon: Leaf,
      },

      {
        id: "fertilizer",
        label: "Fertilizer Recommendation",
        icon: Sprout,
      },

      {
        id: "yield",
        label: "Crop Yield Prediction",
        icon: LineChart,
      },
    ],
    []
  );


  const itemBase =
    "w-full flex items-center gap-3 px-3 py-3 rounded-2xl transition";


  return (

    <aside
      className={`sticky top-0 h-screen border-r border-gray-200 bg-white
        dark:bg-gray-950 dark:border-white/10
        ${
          collapsed
            ? "w-[84px]"
            : "w-[280px]"
        }
        transition-all duration-300 flex flex-col`}
    >

      {/* =================================================
          BRAND
      ================================================= */}

      <div className="relative h-16 border-b border-gray-200 dark:border-white/10 shrink-0">

        <div className="h-full px-4 pr-10 flex items-center justify-center">

          <Link
            to="/dashboard"
            className={`flex items-center gap-3 min-w-0 ${
              collapsed
                ? "justify-center"
                : "justify-start w-full"
            }`}
          >

            <div className="shrink-0 flex items-center justify-center">
              <FarmToolLogo size={44} />
            </div>


            {!collapsed && (

              <div className="min-w-0">

                <div className="font-black leading-none">

                  <span
                    className="text-transparent bg-clip-text
                    bg-gradient-to-r from-cyan-400
                    via-emerald-400 to-yellow-300"
                  >
                    FarmTool
                  </span>

                </div>


                <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  Smart cultivation
                </div>

              </div>

            )}

          </Link>

        </div>


        {/* =================================================
            SIDEBAR TOGGLE
        ================================================= */}

        <button
          onClick={onToggle}
          className="absolute top-1/2 -translate-y-1/2 -right-4
                     h-10 w-10 rounded-full
                     border border-gray-200 bg-white shadow-md
                     hover:bg-gray-50 transition
                     dark:border-white/10 dark:bg-gray-950
                     dark:hover:bg-white/5
                     flex items-center justify-center z-50"
          title={
            collapsed
              ? "Expand sidebar"
              : "Collapse sidebar"
          }
        >

          {collapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}

        </button>

      </div>


      {/* =================================================
          MENU
      ================================================= */}

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2">


        {/* =================================================
            MAIN ITEMS
        ================================================= */}

        {nav.map((item) => {

          const Icon = item.icon;

          const selected =
            active === item.id;


          return (

            <button
              key={item.id}
              onClick={() =>
                onChangeActive(item.id)
              }
              className={`${itemBase} ${
                selected
                  ? "bg-gradient-to-r from-emerald-500/15 to-cyan-500/15 border border-emerald-500/20"
                  : "hover:bg-gray-50 dark:hover:bg-white/5"
              }`}
            >

              <Icon
                size={20}
                className="shrink-0"
              />


              {!collapsed && (

                <span className="font-semibold text-gray-900 dark:text-white">
                  {item.label}
                </span>

              )}

            </button>

          );

        })}


        {/* =================================================
            CROP HEALTH
        ================================================= */}

        <div className="rounded-2xl overflow-hidden">

          <button
            onClick={() =>
              setOpenCropHealth(
                (v) => !v
              )
            }
            className={`${itemBase} ${
              active.startsWith("crop-")
                ? "bg-emerald-50 dark:bg-emerald-400/10"
                : "hover:bg-gray-50 dark:hover:bg-white/5"
            }`}
          >

            <Activity
              className="shrink-0"
              size={20}
            />


            {!collapsed && (

              <>

                <span
                  className="font-semibold flex-1 text-left
                             text-gray-900 dark:text-white"
                >
                  Crop Health
                </span>


                <ChevronDown
                  size={18}
                  className={`transition ${
                    openCropHealth
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </>

            )}

          </button>


          {/* =================================================
              CROP HEALTH SUB-MENU
          ================================================= */}

          {!collapsed &&
            openCropHealth && (

              <div className="pl-12 pr-3 pb-2 pt-1 space-y-1">

                {cropSub.map((s) => {

                  const SubIcon =
                    s.icon;

                  const selected =
                    active ===
                    `crop-${s.id}`;


                  return (

                    <button
                      key={s.id}
                      onClick={() =>
                        onChangeActive(
                          `crop-${s.id}`
                        )
                      }
                      className={`w-full flex items-center
                                 gap-3 text-left text-sm
                                 px-3 py-2.5 rounded-xl
                                 transition ${
                        selected
                          ? "bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10"
                          : "hover:bg-gray-50 dark:hover:bg-white/5"
                      }`}
                    >

                      <SubIcon
                        size={16}
                        className="text-gray-900 dark:text-white/80"
                      />


                      <span
                        className="font-semibold
                                   text-gray-900
                                   dark:text-white"
                      >
                        {s.label}
                      </span>

                    </button>

                  );

                })}

              </div>

            )}

        </div>


        {/* =================================================
            SETTINGS
        ================================================= */}

        <Link
          to="/settings"
          onClick={() =>
            onChangeActive("settings")
          }
          className={`${itemBase} ${
            active === "settings"
              ? "bg-gradient-to-r from-emerald-500/15 to-cyan-500/15 border border-emerald-500/20"
              : "hover:bg-gray-50 dark:hover:bg-white/5"
          }`}
        >

          <Settings
            size={20}
            className="shrink-0"
          />


          {!collapsed && (

            <span className="font-semibold text-gray-900 dark:text-white">
              Settings
            </span>

          )}

        </Link>


        {/* =================================================
            ADMIN PANEL
        ================================================= */}

        <button
          type="button"
          disabled
          className={`${itemBase}
                     opacity-60
                     cursor-not-allowed
                     hover:bg-transparent`}
          title="Admin Panel will be added next"
        >

          <ShieldCheck
            size={20}
            className="shrink-0"
          />


          {!collapsed && (

            <span
              className="font-semibold
                         text-gray-900
                         dark:text-white"
            >

              Admin Panel

              <span
                className="ml-2 text-xs font-bold
                           text-gray-500
                           dark:text-gray-400"
              >
                (soon)
              </span>

            </span>

          )}

        </button>

      </div>

    </aside>

  );

}

