import React, { useState, useMemo } from "react";

const allFields = [
  {
    name: "North Field A",
    crop: "Wheat",
    area: "12.5 ha",
    status: "Healthy",
    location: "North District, Punjab",
    lastAnalyzed: "Jan 15, 2024",
  },
  {
    name: "South Field B",
    crop: "Rice",
    area: "8.2 ha",
    status: "At Risk",
    location: "South Village, Punjab",
    lastAnalyzed: "Jan 12, 2024",
  },
  {
    name: "East Paddy Field",
    crop: "Rice",
    area: "15 ha",
    status: "Healthy",
    location: "East Block, Haryana",
    lastAnalyzed: "Jan 10, 2024",
  },
  {
    name: "West Cotton Plot",
    crop: "Cotton",
    area: "20 ha",
    status: "Monitoring",
    location: "West Zone, Gujarat",
    lastAnalyzed: "Jan 8, 2024",
  },
];

const FieldManagement = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredFields = useMemo(() => {
    return allFields.filter((field) => {
      const matchesSearch =
        field.name.toLowerCase().includes(search.toLowerCase()) ||
        field.crop.toLowerCase().includes(search.toLowerCase()) ||
        field.location.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ? true : field.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  return (
    <div className="page">
      <h2>My Fields</h2>
      <p>Manage and monitor all your agricultural fields.</p>

      <div className="grid-4">
        <div className="panel">
          <h4>Total Fields</h4>
          <h2>{allFields.length}</h2>
        </div>
        <div className="panel">
          <h4>Total Area</h4>
          <h2>81.7 ha</h2>
        </div>
        <div className="panel">
          <h4>Healthy</h4>
          <h2>5</h2>
        </div>
        <div className="panel">
          <h4>At Risk</h4>
          <h2 style={{ color: "#f97316" }}>2</h2>
        </div>
      </div>

      <div
        style={{
          marginTop: 16,
          marginBottom: 8,
          display: "flex",
          gap: 12,
          alignItems: "center",
        }}
      >
        <input
          className="input"
          placeholder="Search fields..."
          style={{ maxWidth: 260 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="input"
          style={{ maxWidth: 180 }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Healthy">Healthy</option>
          <option value="At Risk">At Risk</option>
          <option value="Monitoring">Monitoring</option>
        </select>

        <button className="primary-btn" style={{ background: "#16a34a" }}>
          + Add New Field
        </button>
      </div>

      <div className="grid-4">
        {filteredFields.length === 0 && (
          <p style={{ padding: 8, color: "#6b7280", fontSize: 14 }}>
            No fields match your search/filter.
          </p>
        )}
        {filteredFields.map((field) => (
          <div className="panel" key={field.name}>
            <div style={{ fontSize: 12, color: "#6b7280" }}>{field.area}</div>
            <h3 style={{ marginTop: 8 }}>{field.name}</h3>
            <p style={{ margin: "4px 0" }}>{field.crop}</p>
            <p style={{ fontSize: 13, color: "#6b7280" }}>{field.location}</p>
            <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 8 }}>
              Last analyzed: {field.lastAnalyzed}
            </p>
            <p
              style={{
                marginTop: 8,
                fontSize: 12,
                color:
                  field.status === "At Risk"
                    ? "#f97316"
                    : field.status === "Monitoring"
                    ? "#2563eb"
                    : "#16a34a",
              }}
            >
              {field.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FieldManagement;
