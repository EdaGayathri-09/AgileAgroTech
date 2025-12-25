// src/components/DashboardLayout.jsx
import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

const DashboardLayout = () => {
  const navigate = useNavigate();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const menuItems = [
    { label: "Dashboard", path: "/app/dashboard", icon: "▦" },
    { label: "Crop Health Monitoring", path: "/app/crop-health", icon: "⛶" },
    { label: "Smart Cultivation", path: "/app/smart-cultivation", icon: "杯" },
    { label: "Yield Predictions", path: "/app/yield-predictions", icon: "📊" },
    { label: "Field Management", path: "/app/fields", icon: "🗺" },
    { label: "Settings", path: "/app/settings", icon: "⚙" },
  ];

  // Demo notifications
  const notifications = [
    {
      id: 1,
      title: "High weed density detected",
      description: "Field B requires attention",
      time: "2h ago",
      type: "success",
    },
    {
      id: 2,
      title: "Fertilizer schedule due",
      description: "Plot C scheduled for tomorrow",
      time: "4h ago",
      type: "success",
    },
    {
      id: 3,
      title: "New yield prediction",
      description: "Updated forecast available",
      time: "1d ago",
      type: "neutral",
    },
  ];

  const unreadCount = notifications.length;

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside
        className={
          "sidebar" + (isSidebarCollapsed ? " sidebar-collapsed" : "")
        }
      >
        <div className="sidebar-logo" onClick={() => navigate("/")}>
          <div className="logo-icon">🌿</div>
          {!isSidebarCollapsed && (
            <div className="logo-text">
              <div className="logo-title">SMART FARM</div>
              <div className="logo-subtitle">AGILE AGRO TECH</div>
            </div>
          )}
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                "sidebar-link" + (isActive ? " sidebar-link-active" : "")
              }
            >
              <span className="sidebar-icon">{item.icon}</span>
              {!isSidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <button
          className="sidebar-toggle"
          onClick={() => setIsSidebarCollapsed((v) => !v)}
        >
          {isSidebarCollapsed ? "›" : "‹"}
        </button>

        {!isSidebarCollapsed && (
          <div className="sidebar-footer">© 2024 SMART FARM</div>
        )}
      </aside>

      {/* Main content */}
      <div className="main-area">
        <header className="topbar">
          <div>
            <div className="topbar-greeting">
              Welcome back, <span className="highlight">Sai Harini</span>
            </div>
            <div className="topbar-date">{today}</div>
          </div>

          <div className="topbar-right">
            {/* Notification dropdown */}
            <div className="dropdown-wrapper">
              <button
                className="icon-button notification-btn"
                onClick={() => {
                  setShowNotifications((v) => !v);
                  setShowProfileMenu(false);
                }}
              >
                🔔
                {unreadCount > 0 && (
                  <span className="badge">{unreadCount}</span>
                )}
              </button>

              {showNotifications && (
                <div className="dropdown-panel notifications-panel">
                  <h4>Notifications</h4>
                  <div className="notifications-list">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={
                          "notification-item " +
                          (n.type === "success" ? "notif-success" : "notif-neutral")
                        }
                      >
                        <div className="notif-dot-wrapper">
                          <span
                            className={
                              "notif-dot " +
                              (n.type === "success"
                                ? "notif-dot-success"
                                : "notif-dot-neutral")
                            }
                          />
                        </div>
                        <div>
                          <div className="notif-title">{n.title}</div>
                          <div className="notif-desc">{n.description}</div>
                          <div className="notif-time">{n.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="dropdown-footer-btn">
                    View all notifications
                  </button>
                </div>
              )}
            </div>

            {/* Profile dropdown */}
            <div className="dropdown-wrapper">
              <button
                className="profile-badge profile-button"
                onClick={() => {
                  setShowProfileMenu((v) => !v);
                  setShowNotifications(false);
                }}
              >
                S ▾
              </button>
              {showProfileMenu && (
                <div className="dropdown-panel profile-panel">
                  <div className="profile-header">
                    <div className="profile-name">Sai Harini</div>
                    <div className="profile-email">saiharini1001@gmail.com</div>
                  </div>
                  <button
                    className="profile-item"
                    onClick={() => {
                      navigate("/app/settings");
                      setShowProfileMenu(false);
                    }}
                  >
                    ⚙ Settings
                  </button>
                  <button
                    className="profile-item logout"
                    onClick={() => navigate("/login")}
                  >
                    ↩ Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
