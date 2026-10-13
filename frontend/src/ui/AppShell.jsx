import React, { useState } from "react";
import Sidebar from "./Sidebar";
import TopHeader from "./TopHeader";

export default function AppShell({ children, active, onChangeActive }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((v) => !v)}
          active={active}
          onChangeActive={onChangeActive}
        />

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Top Header */}
          <TopHeader pageTitle={active?.toUpperCase?.() || "Dashboard"} />

          {/* Page Content */}
          <main className="p-4 sm:p-6 lg:p-10">{children}</main>
        </div>
      </div>
    </div>
  );
}
