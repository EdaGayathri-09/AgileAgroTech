import React, { useMemo, useRef, useState } from "react";
import {
  Leaf,
  Sparkles,
  Upload,
  Image as ImageIcon,
  Camera,
  X,
} from "lucide-react";

export default function WeedDetection() {
  const fileRef = useRef(null);
  const [crop, setCrop] = useState("Tomato");
  const [imageUrl, setImageUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const crops = useMemo(
    () => [
      "Tomato", "Paddy (Rice)", "Wheat", "Cotton", "Sugarcane", "Maize",
      "Groundnut", "Potato", "Onion", "Mirchi (Chilli)", "Brinjal (Eggplant)",
      "Okra (Lady Finger)", "Cabbage", "Cauliflower", "Beans", "Carrot",
      "Cucumber", "Pumpkin", "Bitter Gourd", "Bottle Gourd", "Mango",
      "Banana", "Grapes", "Papaya", "Guava", "Orange", "Lemon", "Tea",
      "Coffee", "Turmeric", "Ginger", "Sunflower", "Soybean", "Mustard",
      "Jowar (Sorghum)", "Bajra (Pearl Millet)", "Rose", "Jasmine",
      "Marigold", "Tulsi", "Coconut", "Arecanut",
    ],
    []
  );

  function handlePickFile() {
    fileRef.current?.click();
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setResult(null);
  }

  function clearImage() {
    setImageUrl("");
    setResult(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function handleAnalyze() {
    if (!imageUrl || !fileRef.current?.files?.[0]) return;
    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", fileRef.current.files[0]);

      const response = await fetch("http://localhost:5000/weed/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Server error");
      }

      const data = await response.json();

      if (data.image) {
        setImageUrl(data.image);
      }

      setResult({
        weed: data.weed,
        count: data.count,
        confidence: data.confidence + "%",
        severity: data.severity,
        suggestion: data.suggestion,
        crop: crop,
      });
    } catch (err) {
      console.error("Error analyzing image:", err);
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Intro Card */}
      <div className="rounded-[28px] border border-gray-200 bg-white dark:border-white/10 dark:bg-gray-950/60 shadow-sm p-6 md:p-7">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-lime-500 text-white flex items-center justify-center shadow">
            <Leaf size={22} />
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-lg text-gray-900 dark:text-white">
              Weed Detection
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Upload a farm image to detect possible weeds with AI assistance.
            </div>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 text-xs font-extrabold dark:bg-emerald-400/10 dark:text-emerald-200 dark:border-emerald-400/20">
              <Sparkles size={14} /> AI Powered
            </div>
          </div>
        </div>
      </div>

      {/* Upload + Preview Card */}
      <div className="rounded-[28px] border border-gray-200 bg-white dark:border-white/10 dark:bg-gray-950/60 shadow-sm overflow-hidden">
        <div className="px-6 md:px-7 py-5 border-b border-gray-100 dark:border-white/10">
          <div className="font-extrabold text-gray-900 dark:text-white">Upload Image</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Drag & drop or browse an image for weed analysis.</div>
        </div>

        <div className="p-6 md:p-7">
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />

          <div className={`relative rounded-[26px] border-2 border-dashed p-6 md:p-8 transition ${imageUrl ? "border-emerald-300 dark:border-emerald-400/40 bg-gray-50 dark:bg-white/5" : "border-emerald-400 bg-gray-50 dark:bg-white/5"}`}>
            {!imageUrl ? (
              <div className="text-center">
                <div className="mx-auto h-16 w-16 rounded-3xl bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200 flex items-center justify-center">
                  <Upload size={26} />
                </div>
                <div className="mt-5 text-xl font-black text-gray-900 dark:text-white">Upload Image</div>
                <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">Drag and drop or click to browse</div>
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button onClick={handlePickFile} className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold border border-gray-200 bg-white hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 transition">
                    <ImageIcon size={18} className="text-cyan-600 dark:text-cyan-300" />
                    Browse Files
                  </button>
                  <button onClick={handlePickFile} className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold border border-gray-200 bg-white hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 transition">
                    <Camera size={18} className="text-emerald-600 dark:text-emerald-300" />
                    Take Photo
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative">
                <img src={imageUrl} alt="Preview" className="w-full h-[260px] md:h-[340px] object-contain rounded-[22px]" />
                <button onClick={clearImage} className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/95 hover:bg-white border border-gray-200 shadow flex items-center justify-center transition">
                  <X size={20} />
                </button>
              </div>
            )}
          </div>

          {/* Crop Selector */}
          <div className="mt-7">
            <div className="font-extrabold text-gray-900 dark:text-white">Select Crop Type</div>
            <div className="mt-4 flex flex-wrap gap-3 max-h-[150px] overflow-y-auto p-1">
              {crops.map((c) => (
                <button
                  key={c}
                  onClick={() => setCrop(c)}
                  className={`px-4 py-2 rounded-2xl font-bold text-sm transition border ${crop === c ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-200 dark:border-emerald-400/20" : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 dark:bg-white/5 dark:text-gray-200 dark:border-white/10 dark:hover:bg-white/10"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Analyze Button */}
          <div className="mt-7 flex justify-end">
            <button
              disabled={!imageUrl || loading}
              onClick={handleAnalyze}
              className={`px-8 py-3 rounded-2xl font-extrabold text-white transition shadow ${!imageUrl || loading ? "bg-gray-300 dark:bg-white/10 cursor-not-allowed" : "bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95"}`}
            >
              {loading ? "Analyzing..." : "Analyze"}
            </button>
          </div>
        </div>
      </div>

      {/* Result Card */}
      {result && (
        <div className="rounded-[28px] border border-gray-200 bg-white dark:border-white/10 dark:bg-gray-950/60 shadow-sm p-6 md:p-7">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="text-sm font-bold text-gray-600 dark:text-gray-300">Result</div>
              <div className="mt-2 text-2xl font-black text-gray-900 dark:text-white">{result.weed}</div>
              <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">Found: <b>{result.count} weeds</b> in <b>{result.crop}</b></div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-gray-600 dark:text-gray-300">Confidence</div>
              <div className="mt-2 inline-flex items-center rounded-full px-4 py-2 text-sm font-black border bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-200 dark:border-emerald-400/20">
                {result.confidence}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <InfoBox title="Severity" value={result.severity} tone="amber" />
            <InfoBox title="Recommended Action" value={result.suggestion} tone="emerald" big />
            <InfoBox title="AI Notes" value="Check annotated image for exact weed locations." tone="cyan" />
          </div>
        </div>
      )}
    </div>
  );
}

function InfoBox({ title, value, tone = "emerald", big = false }) {
  const toneClass =
    tone === "emerald" ? "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-200 dark:border-emerald-400/20" :
    tone === "amber" ? "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:border-amber-400/20" :
    "bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-400/10 dark:text-cyan-200 dark:border-cyan-400/20";

  return (
    <div className={`rounded-3xl border p-5 ${toneClass} ${big ? "md:col-span-1" : ""}`}>
      <div className="text-xs font-extrabold tracking-wide opacity-80">{title}</div>
      <div className={`mt-2 ${big ? "text-sm" : "text-lg"} font-black leading-snug`}>{value}</div>
    </div>
  );
}