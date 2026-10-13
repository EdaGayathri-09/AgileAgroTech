import React, { useState } from "react";

export default function ImageWithFallback({
  src,
  alt = "",
  className = "",
  fallbackText = "FT",
}) {
  const [error, setError] = useState(false);

  if (!src || error) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white font-black ${className}`}
      >
        {fallbackText}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setError(true)}
      className={className}
    />
  );
}
