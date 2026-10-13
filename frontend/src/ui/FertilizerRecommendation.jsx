
import React, { useState } from "react";
import {
  FlaskConical,
  Sparkles,
  AlertCircle,
} from "lucide-react";

// Flask API endpoint
const API_URL = "http://127.0.0.1:5000/api/fertilizer/predict";

const INITIAL_FORM_DATA = {
  temperature: "",
  humidity: "",
  soilMoisture: "",
  soilType: "",
  cropType: "",
  nitrogen: "",
  potassium: "",
  phosphorus: "",
};

const SOIL_TYPES = [
  "Sandy",
  "Sandy Loam",
  "Loamy",
  "Clay Loam",
  "Clay",
];


const CROP_TYPES = [
  "Arhar/Tur",
  "Bajra",
  "Barley",
  "Coriander",
  "Cotton (Lint)",
  "Cowpea (Lobia)",
  "Dry Chillies",
  "Garlic",
  "Ginger",
  "Gram (Chickpea)",
  "Groundnut",
  "Jowar",
  "Linseed (Flax)",
  "Maize (Fodder)",
  "Maize (Grain)",
  "Masoor (Red Lentil)",
  "Moong (Green Gram)",
  "Onion",
  "Peas & Beans (Pulses)",
  "Potato",
  "Ragi (Finger Millet)",
  "Rapeseed & Mustard",
  "Rice",
  "Safflower",
  "Sugarcane",
  "Sunflower",
  "Turmeric",
  "Urad (Black Gram)",
  "Urad Bean",
  "Wheat",
];



const NUMERIC_FIELDS = [
  "temperature",
  "humidity",
  "soilMoisture",
  "nitrogen",
  "potassium",
  "phosphorus",
];

export default function FertilizerRecommendation() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear an old result or error when the user edits inputs.
    setResult(null);
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setResult(null);
    setError("");

    try {
      // Validate numerical values before sending the request.
      for (const field of NUMERIC_FIELDS) {
        const value = formData[field].trim();

        if (value === "" || !Number.isFinite(Number(value))) {
          throw new Error(
            `Please enter a valid number for ${field}.`
          );
        }
      }

      if (!formData.soilType || !formData.cropType) {
        throw new Error(
          "Please select both soil type and crop type."
        );
      }

      // Match the exact feature names expected by Flask.
      const inputData = {
        Temperature: Number(formData.temperature),
        Humidity: Number(formData.humidity),
        "Soil Moisture": Number(formData.soilMoisture),
        "Soil Type": formData.soilType,
        "Crop Type": formData.cropType,
        Nitrogen: Number(formData.nitrogen),
        Potassium: Number(formData.potassium),
        Phosphorus: Number(formData.phosphorus),
      };

      let response;

      try {
        response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(inputData),
        });
      } catch {
        throw new Error(
          "Could not connect to the Flask server. Make sure the backend is running on port 5000 and the API URL is correct."
        );
      }

      // Handle JSON and unexpected server responses.
      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error(
          `The server returned an invalid response (HTTP ${response.status}). Check the Flask terminal for details.`
        );
      }

      // Handle errors returned by Flask.
      if (!response.ok) {
        const details = data.missing_fields
          ? `Missing fields: ${data.missing_fields.join(", ")}.`
          : data.valid_values
            ? `Valid values: ${data.valid_values.join(", ")}.`
            : "";

        throw new Error(
          [data.error || "Fertilizer prediction failed.", details]
            .filter(Boolean)
            .join(" ")
        );
      }

      // Support the response keys used by your Flask API.
      const fertilizer =
        data.recommended_fertilizer ??
        data.fertilizer ??
        data.recommendation;

      if (
        typeof fertilizer !== "string" ||
        fertilizer.trim() === ""
      ) {
        throw new Error(
          "The API responded, but no valid fertilizer name was returned."
        );
      }

      setResult({
        fertilizer: fertilizer.trim(),
        confidence: data.confidence,
      });
    } catch (err) {
      console.error("Fertilizer recommendation error:", err);

      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setFormData({ ...INITIAL_FORM_DATA });
    setResult(null);
    setError("");
  }

  return (
    <div className="space-y-8">
      {/* Intro Card */}
      <div className="rounded-[28px] border border-gray-200 bg-white shadow-sm p-6 md:p-7 dark:border-white/10 dark:bg-gray-950/60">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white flex items-center justify-center shadow">
            <FlaskConical size={22} />
          </div>

          <div>
            <div className="font-extrabold text-lg text-gray-900 dark:text-white">
              Fertilizer Recommendation
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              Enter soil and environmental conditions to get a
              fertilizer recommendation from the machine learning model.
            </div>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 text-xs font-extrabold dark:bg-emerald-400/10 dark:text-emerald-200 dark:border-emerald-400/20">
              <Sparkles size={14} />
              AI Powered
            </div>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="rounded-[28px] border border-gray-200 bg-white shadow-sm overflow-hidden dark:border-white/10 dark:bg-gray-950/60">
        <div className="px-6 md:px-7 py-5 border-b border-gray-100 dark:border-white/10">
          <div className="font-extrabold text-gray-900 dark:text-white">
            Crop & Soil Information
          </div>

          <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Provide all the required information for fertilizer prediction.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-7">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              label="Temperature (°C)"
              name="temperature"
              value={formData.temperature}
              onChange={handleChange}
              placeholder="Enter temperature"
              min="-100"
              max="100"
            />

            <FormField
              label="Humidity (%)"
              name="humidity"
              value={formData.humidity}
              onChange={handleChange}
              placeholder="Enter humidity"
              min="0"
              max="100"
            />

            <FormField
              label="Soil Moisture (%)"
              name="soilMoisture"
              value={formData.soilMoisture}
              onChange={handleChange}
              placeholder="Enter soil moisture"
              min="0"
              max="100"
            />

            {/* Soil Type */}
            <SelectField
              label="Soil Type"
              name="soilType"
              value={formData.soilType}
              onChange={handleChange}
              placeholder="Select soil type"
              options={SOIL_TYPES}
            />

            {/* Crop Type */}
            <SelectField
              label="Crop Type"
              name="cropType"
              value={formData.cropType}
              onChange={handleChange}
              placeholder="Select crop"
              options={CROP_TYPES}
            />

            <FormField
              label="Nitrogen (N)"
              name="nitrogen"
              value={formData.nitrogen}
              onChange={handleChange}
              placeholder="Enter nitrogen value"
              min="0"
            />

            <FormField
              label="Potassium (K)"
              name="potassium"
              value={formData.potassium}
              onChange={handleChange}
              placeholder="Enter potassium value"
              min="0"
            />

            <FormField
              label="Phosphorus (P)"
              name="phosphorus"
              value={formData.phosphorus}
              onChange={handleChange}
              placeholder="Enter phosphorus value"
              min="0"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-200"
            >
              <AlertCircle
                size={20}
                className="shrink-0 mt-0.5"
              />
              <span>{error}</span>
            </div>
          )}

          {/* Buttons */}
          <div className="mt-8 flex flex-col-reverse sm:flex-row justify-end gap-3">
            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="px-6 py-3 rounded-2xl font-bold border border-gray-200 text-gray-700 hover:bg-gray-50 transition disabled:opacity-50 dark:border-white/10 dark:text-gray-200 dark:hover:bg-white/5"
            >
              Reset
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 rounded-2xl font-extrabold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95 transition shadow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? "Predicting..."
                : "Get Fertilizer Recommendation"}
            </button>
          </div>
        </form>
      </div>

      {/* Prediction Result */}
      {result && (
        <div
          role="status"
          className="rounded-[28px] border border-emerald-200 bg-emerald-50 p-6 md:p-7 dark:border-emerald-400/20 dark:bg-emerald-400/10"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-200">
            <Sparkles size={17} />
            Recommended Fertilizer
          </div>

          <div className="mt-2 text-2xl font-black text-emerald-900 dark:text-white">
            {result.fertilizer}
          </div>

          {typeof result.confidence === "number" &&
            Number.isFinite(result.confidence) && (
              <div className="mt-3 text-sm text-emerald-800 dark:text-emerald-200">
                Model confidence: {result.confidence}%
              </div>
            )}

          <p className="mt-3 text-xs text-gray-600 dark:text-gray-300">
            This recommendation is a machine learning prediction
            based on the supplied inputs and training data. Confirm
            fertilizer choice and dosage using soil-test results
            and local agricultural guidance.
          </p>
        </div>
      )}
    </div>
  );
}

/* Reusable numerical input component */
function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  min,
  max,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type="number"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        step="any"
        min={min}
        max={max}
        className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:border-white/10 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500 dark:focus:ring-emerald-400/10"
      />
    </div>
  );
}

/* Reusable dropdown component */
function SelectField({
  label,
  name,
  value,
  onChange,
  placeholder,
  options,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2"
      >
        {label}
      </label>

      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required
        className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:border-white/10 dark:bg-gray-900 dark:text-white dark:focus:ring-emerald-400/10"
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
