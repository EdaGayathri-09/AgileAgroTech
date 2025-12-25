// src/pages/Dashboard.jsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const fertData = [
  { field: "Field A", used: 45, recommended: 50 },
  { field: "Field B", used: 60, recommended: 55 },
  { field: "Field C", used: 35, recommended: 38 },
  { field: "North", used: 50, recommended: 47 },
  { field: "South", used: 30, recommended: 35 },
];

const Dashboard = () => {
  return (
    <div className="page">
      <div className="grid-4">
        <div className="stat-card">
          <p>Active Fields Monitored</p>
          <h2>9</h2>
          <span className="stat-sub">+2 this month</span>
        </div>
        <div className="stat-card">
          <p>Today's AI Analyses</p>
          <h2>0</h2>
          <span className="stat-sub">+5 from yesterday</span>
        </div>
        <div className="stat-card">
          <p>Potential Issues Detected</p>
          <h2>2</h2>
        </div>
        <div className="stat-card">
          <p>Predicted Avg. Yield</p>
          <h2>4.2 t/ha</h2>
          <span className="stat-sub">+12% vs last season</span>
        </div>
      </div>

      <h3 className="section-title">Quick Actions</h3>
      <div className="grid-4">
        <div className="action-card">Upload Crop Image</div>
        <div className="action-card">Fertilizer Recommendation</div>
        <div className="action-card">View Yield Prediction</div>
        <div className="action-card">Download Report</div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <h3>AI Insights</h3>
          <ul className="insights-list">
            <li>Possible disease detected – High</li>
            <li>Weeds rising in South Field – Medium</li>
            <li>Irrigation schedule optimized – Low</li>
            <li>Crop ripeness optimal – Success</li>
          </ul>
        </div>

        <div className="panel">
          <h3>Yield Prediction</h3>
          <p style={{ fontSize: 13, color: "#6b7280" }}>
            Upcoming season forecast.
          </p>
          {/* If you use Recharts for yield trend, add the line chart here (like in YieldPredictions.jsx) */}
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              {/* simple placeholder chart (can replace with a LineChart) */}
              <BarChart data={fertData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="field" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="used" name="Used" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Fertilizer usage panel with bar chart */}
      <div className="panel" style={{ marginTop: 20 }}>
        <h3>Fertilizer Usage</h3>
        <p style={{ fontSize: 13, color: "#6b7280" }}>
          Used vs recommended (kg/ha).
        </p>
        <div style={{ height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={fertData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="field" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="used" name="Used" />
              <Bar dataKey="recommended" name="Recommended" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
