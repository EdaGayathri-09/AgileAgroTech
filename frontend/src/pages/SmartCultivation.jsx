import React, { useState } from "react";

const SmartCultivation = () => {
  const [form, setForm] = useState({
    crop: "",
    stage: "",
    soil: "",
    ph: "",
    rainfall: "",
    fertilizer: "",
  });
  const [recommendation, setRecommendation] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = () => {
    // Simple fake logic
    const rec = {
      title: "AI Cultivation Recommendation",
      fertilizerPlan: "",
      irrigation: "",
      tips: [],
    };

    if (form.crop.toLowerCase().includes("rice")) {
      rec.fertilizerPlan =
        "Apply 40 kg/acre Nitrogen (split into 2–3 doses) and 20 kg/acre Phosphorus.";
      rec.irrigation =
        "Maintain shallow standing water (2–3 cm) during tillering stage.";
      rec.tips = [
        "Check for weeds after rainfall and use selective herbicide if needed.",
        "Avoid water stagnation above 5 cm for long periods.",
      ];
    } else if (form.crop.toLowerCase().includes("wheat")) {
      rec.fertilizerPlan =
        "Apply NPK in 3 splits: 40% at sowing, 40% at tillering, 20% before heading.";
      rec.irrigation =
        "Irrigate at critical stages: crown root initiation, tillering, and grain filling.";
      rec.tips = [
        "Monitor for rust diseases during cooler months.",
        "Use balanced fertilizer to avoid lodging.",
      ];
    } else {
      rec.fertilizerPlan =
        "Use a balanced NPK (e.g., 17:17:17) based on local soil test recommendations.";
      rec.irrigation =
        "Irrigate when top 3–4 cm of soil becomes dry. Avoid overwatering.";
      rec.tips = [
        "Get a soil test done for exact fertilizer needs.",
        "Mulch to conserve soil moisture and improve structure.",
      ];
    }

    setRecommendation(rec);
  };

  return (
    <div className="page">
      <h2>Smart Cultivation</h2>
      <p>AI-powered fertilizer recommendations and cultivation suggestions.</p>

      <div className="grid-2">
        <div className="panel">
          <h3>Cultivation Parameters</h3>
          <p>Enter your field data for personalized recommendations.</p>

          <form
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
              marginTop: "16px",
            }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label>Crop Type</label>
              <input
                className="input"
                name="crop"
                placeholder="e.g., Rice, Wheat"
                value={form.crop}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Growth Stage</label>
              <input
                className="input"
                name="stage"
                placeholder="e.g., Vegetative, Flowering"
                value={form.stage}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Soil Type</label>
              <input
                className="input"
                name="soil"
                placeholder="e.g., Loamy, Clay"
                value={form.soil}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Soil pH</label>
              <input
                className="input"
                name="ph"
                placeholder="e.g., 6.5"
                value={form.ph}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Recent Rainfall (mm)</label>
              <input
                className="input"
                name="rainfall"
                placeholder="e.g., 50"
                value={form.rainfall}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Last Fertilizer Used</label>
              <input
                className="input"
                name="fertilizer"
                placeholder="e.g., Urea, DAP"
                value={form.fertilizer}
                onChange={handleChange}
              />
            </div>
          </form>

          <button
            className="primary-btn"
            style={{ marginTop: 16, width: "220px", background: "#16a34a" }}
            onClick={handleGenerate}
          >
            Generate Recommendation
          </button>
        </div>

        <div className="panel">
          <h3>Recommendations</h3>
          {!recommendation && (
            <p style={{ color: "#6b7280", fontSize: 14 }}>
              Fill in the cultivation parameters and click{" "}
              <b>Generate Recommendation</b> to see AI suggestions here.
            </p>
          )}

          {recommendation && (
            <div style={{ marginTop: 8 }}>
              <p>
                <b>Fertilizer Plan:</b> {recommendation.fertilizerPlan}
              </p>
              <p style={{ marginTop: 8 }}>
                <b>Irrigation:</b> {recommendation.irrigation}
              </p>
              <p style={{ marginTop: 8 }}>
                <b>Tips:</b>
              </p>
              <ul>
                {recommendation.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SmartCultivation;
