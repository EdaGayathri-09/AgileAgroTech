import React, { useState } from "react";

const CropHealth = () => {
  const [file, setFile] = useState(null); // Track actual file
  const [fileName, setFileName] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState("");

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
      setAnalysisResult(null);
      setError("");
    }
  };

  // Send file to backend and get prediction
  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);
    setError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json();
        setError(errData.error || "Prediction failed");
        setIsAnalyzing(false);
        return;
      }

      const data = await response.json();

      setAnalysisResult({
        status: data.status,
        confidence: data.confidence,
        severity: data.severity,
        actions: data.actions,
      });

    } catch (err) {
      console.error("Error:", err);
      setError("Server error. Please try again.");
    }

    setIsAnalyzing(false);
  };

  return (
    <div className="page">
      <h2>Crop Health AI</h2>
      <p>Upload images for AI-powered disease, weed, and ripeness detection.</p>

      <div className="grid-2">
        {/* Upload */}
        <div className="panel">
          <h3>Upload Crop Image</h3>
          <p>Upload leaf, plant, or field image for AI analysis.</p>

          <label
            style={{
              border: "2px dashed #d1d5db",
              borderRadius: "16px",
              padding: "30px",
              textAlign: "center",
              marginTop: "12px",
              display: "block",
              cursor: "pointer",
            }}
          >
            <p style={{ marginBottom: 4 }}>
              {fileName ? `Selected: ${fileName}` : "Drag & drop or click to browse"}
            </p>
            <p style={{ fontSize: 12, color: "#6b7280" }}>
              JPG / PNG • Max 10 MB
            </p>
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
          </label>

          <button
            className="primary-btn"
            style={{
              marginTop: 16,
              background: file ? "#16a34a" : "#9ca3af",
              cursor: file ? "pointer" : "not-allowed",
            }}
            disabled={!file || isAnalyzing}
            onClick={handleAnalyze}
          >
            {isAnalyzing ? "Running AI Analysis..." : "Run AI Analysis"}
          </button>

          {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}
        </div>

        {/* Result */}
        <div className="panel">
          <h3>AI Analysis Result</h3>

          {!file && !analysisResult && !error && (
            <p style={{ color: "#6b7280", fontSize: 14 }}>
              Upload a crop image and click <b>Run AI Analysis</b> to see
              disease / weed / ripeness insights here.
            </p>
          )}

          {file && !analysisResult && isAnalyzing && (
            <p style={{ color: "#0ea5e9", fontSize: 14 }}>
              Analyzing <b>{fileName}</b>… please wait.
            </p>
          )}

          {analysisResult && (
            <div style={{ marginTop: 8 }}>
              <p>
                <b>Status:</b> {analysisResult.status}
              </p>
              <p>
                <b>AI Confidence:</b> {analysisResult.confidence}
              </p>
              <p>
                <b>Severity:</b> {analysisResult.severity}
              </p>
              <p style={{ marginTop: 8 }}>
                <b>Recommended Actions:</b>
              </p>
              <ul>
                {analysisResult.actions.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropHealth;
