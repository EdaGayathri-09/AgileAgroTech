// src/pages/SettingsPage.jsx
import React, { useState } from "react";

const SettingsPage = () => {
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    weekly: true,
  });

  const handleToggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page">
      <h2>Settings</h2>
      <p>Manage your account preferences and settings.</p>

      {/* Profile card */}
      <div className="panel settings-card" style={{ marginTop: 12 }}>
        <div className="settings-card-header">
          <div className="settings-icon" aria-hidden>
            👤
          </div>
          <div>
            <h3 style={{ margin: 0 }}>Profile Information</h3>
            <p className="settings-subtitle" style={{ margin: 0 }}>
              Update your personal details
            </p>
          </div>
        </div>

        <div
          className="settings-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginTop: 12,
          }}
        >
          <div>
            <label>Full Name</label>
            <input className="input" defaultValue="Sai Harini" />
          </div>
          <div>
            <label>Email</label>
            <input
              className="input"
              defaultValue="saiharini1001@gmail.com"
              disabled
            />
          </div>
          <div>
            <label>Phone Number</label>
            <input className="input" defaultValue="+91 98765 43210" />
          </div>
          <div>
            <label>Region</label>
            <select className="input">
              <option>Select region</option>
              <option>India</option>
              <option>Other</option>
            </select>
          </div>
          <div style={{ gridColumn: "1 / span 2" }}>
            <label>Primary Crop</label>
            <select className="input">
              <option>Select crop</option>
              <option>Rice</option>
              <option>Wheat</option>
              <option>Corn</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <button
          className="primary-btn"
          style={{ marginTop: 16, width: 180, background: "#16a34a" }}
          onClick={handleSave}
        >
          💾 Save Changes
        </button>
        {saved && (
          <p style={{ marginTop: 8, fontSize: 13, color: "#16a34a" }}>
            ✅ Changes saved (demo).
          </p>
        )}
      </div>

      {/* Notification preferences */}
      <div className="panel" style={{ marginTop: 20 }}>
        <h3>Notification Preferences</h3>
        <p>Choose how you want to receive alerts.</p>
        <ul
          style={{
            listStyle: "none",
            paddingLeft: 0,
            marginTop: 12,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <li>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="checkbox"
                checked={notifications.email}
                onChange={() => handleToggle("email")}
              />
              Email Notifications
            </label>
          </li>
          <li>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="checkbox"
                checked={notifications.sms}
                onChange={() => handleToggle("sms")}
              />
              SMS Alerts
            </label>
          </li>
          <li>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="checkbox"
                checked={notifications.push}
                onChange={() => handleToggle("push")}
              />
              Push Notifications
            </label>
          </li>
          <li>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="checkbox"
                checked={notifications.weekly}
                onChange={() => handleToggle("weekly")}
              />
              Weekly Report
            </label>
          </li>
        </ul>
      </div>

      {/* Language & units */}
      <div className="panel" style={{ marginTop: 20 }}>
        <h3>Language &amp; Units</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginTop: 12,
          }}
        >
          <div>
            <label>Language</label>
            <select className="input">
              <option>English</option>
            </select>
          </div>
          <div>
            <label>Measurement Units</label>
            <select className="input">
              <option>Metric (hectares, kg)</option>
              <option>Imperial</option>
            </select>
          </div>
        </div>
      </div>

      {/* Account security */}
      <div className="panel" style={{ marginTop: 20 }}>
        <h3>Account Security</h3>
        <button className="ghost-btn" style={{ marginTop: 8 }}>
          Change Password
        </button>
        <button
          className="primary-btn"
          style={{ marginTop: 12, background: "#ef4444" }}
        >
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
