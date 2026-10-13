import React from "react";

export default function LanguageModal({ open, onClose, currentLang, onSelectLang }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999]">
      {/* overlay */}
      <div
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
      />

      {/* modal */}
      <div className="absolute left-1/2 top-1/2 w-[92%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <p className="font-extrabold text-white text-lg">Select Language</p>
          <button onClick={onClose} className="text-white/80 hover:text-white text-xl">
            ✕
          </button>
        </div>

        <div className="p-6 space-y-3">
          <LangBtn active={currentLang === "en"} onClick={() => onSelectLang("en")}>
            English
          </LangBtn>
          <LangBtn active={currentLang === "hi"} onClick={() => onSelectLang("hi")}>
            हिन्दी (Hindi)
          </LangBtn>
          <LangBtn active={currentLang === "te"} onClick={() => onSelectLang("te")}>
            తెలుగు (Telugu)
          </LangBtn>
        </div>
      </div>
    </div>
  );
}

function LangBtn({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-2xl px-5 py-4 text-left font-semibold transition border
      ${active
        ? "border-emerald-300/40 bg-emerald-400/15 text-white"
        : "border-white/10 bg-white/5 text-white/90 hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}
