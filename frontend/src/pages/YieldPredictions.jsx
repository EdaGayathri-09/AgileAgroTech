// src/pages/YieldPredictions.jsx
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const yieldTrendData = [
  { year: 2020, actual: 3.1, predicted: 3.0 },
  { year: 2021, actual: 3.5, predicted: 3.4 },
  { year: 2022, actual: 3.8, predicted: 3.7 },
  { year: 2023, actual: 4.0, predicted: 4.1 },
  { year: 2024, actual: 4.1, predicted: 4.3 },
];

const factorData = [
  { name: "Soil Quality", impact: 90 },
  { name: "Rainfall", impact: 75 },
  { name: "Fertilizer", impact: 68 },
  { name: "Disease", impact: -20 },
  { name: "Pests", impact: -12 },
  { name: "Weather", impact: 35 },
];

const cropDistribution = [
  { name: "Field A - Wheat", value: 30 },
  { name: "Field B - Rice", value: 25 },
  { name: "North - Corn", value: 20 },
  { name: "South - Soybean", value: 15 },
  { name: "East - Cotton", value: 10 },
];

const COLORS = ["#22c55e", "#16a34a", "#4ade80", "#38bdf8", "#f97316"];

const YieldPredictions = () => {
  return (
    <div className="page">
      <h2>Yield Analytics</h2>
      <p>Big data analytics for crop yield predictions and insights.</p>

      {/* Filters */}
      <div className="panel" style={{ marginTop: 16 }}>
        <h3>Filters</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 12,
            marginTop: 12,
          }}
        >
          <div>
            <label>Crop Type</label>
            <select className="input">
              <option>All Crops</option>
            </select>
          </div>
          <div>
            <label>Season / Year</label>
            <select className="input">
              <option>2024</option>
            </select>
          </div>
          <div>
            <label>Field / Plot</label>
            <select className="input">
              <option>All Fields</option>
            </select>
          </div>
          <div>
            <label>Region</label>
            <select className="input">
              <option>All Regions</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid-4">
        <div className="panel">
          <h4>Predicted Yield</h4>
          <h2>4.2 tons/hectare</h2>
          <p className="stat-sub">+12% vs last season • 85% confidence</p>
        </div>
        <div className="panel">
          <h4>Best Performing Field</h4>
          <p>Field A – Wheat • 4.8 t/ha</p>
        </div>
        <div className="panel">
          <h4>Risk of Yield Loss</h4>
          <p>Field B – Disease • 15% potential reduction</p>
        </div>
        <div className="panel">
          <h4>Improvement Action</h4>
          <p>Increase irrigation – North field needs 20% more water</p>
        </div>
      </div>

      {/* Trend + factors */}
      <div className="grid-2">
        <div className="panel">
          <h3>Yield Trend</h3>
          <p style={{ fontSize: 13, color: "#6b7280" }}>
            Historical and predicted yield across seasons.
          </p>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yieldTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis unit=" t/ha" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="actual" name="Actual" />
                <Line
                  type="monotone"
                  dataKey="predicted"
                  name="Predicted"
                  strokeDasharray="4 2"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <h3>Factors Impacting Yield</h3>
          <p style={{ fontSize: 13, color: "#6b7280" }}>Contribution analysis.</p>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={factorData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" />
                <Tooltip />
                <Legend />
                <Bar dataKey="impact" name="Impact (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Distribution + summary */}
      <div className="grid-2">
        <div className="panel">
          <h3>Crop Distribution</h3>
          <div style={{ height: 260, display: "flex", alignItems: "center" }}>
            <ResponsiveContainer width="60%" height="100%">
              <PieChart>
                <Pie
                  data={cropDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {cropDistribution.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <ul style={{ listStyle: "none", fontSize: 12 }}>
              {cropDistribution.map((c) => (
                <li key={c.name}>
                  {c.name}: {c.value}%
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="panel">
          <h3>Analysis Summary</h3>
          <p>
            <strong>Positive Outlook:</strong> Overall yield is projected to
            increase by 12% compared to last season. Soil quality and optimal
            fertilizer application are the main contributing factors.
          </p>
          <p style={{ marginTop: 10 }}>
            <strong>Areas of Concern:</strong> Field B shows signs of disease
            that could reduce yield by 15%. Early intervention is recommended.
            Additionally, the East field requires increased irrigation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default YieldPredictions;
