import React, { useEffect, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function HeroCarousel({ t }) {
  const slides = useMemo(
    () => [
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=2400&q=80",
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=2400&q=80",
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=2400&q=80",
      "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=2400&q=80",
    ],
    []
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((p) => (p + 1) % slides.length), 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative h-[100vh] min-h-[680px] w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {slides.map((img, i) => (
          <div
            key={img}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}

        {/* overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/85 via-black/45 to-cyan-950/20" />

        {/* glow blobs */}
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-cyan-400/12 blur-3xl" />
        <div className="absolute top-40 -right-24 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="mx-auto max-w-7xl px-6 text-center text-white">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/10 text-xs font-semibold tracking-wide">
            {t.heroBadge}
          </div>

          {/* ✅ FIXED TITLE (no crowding + no cut) */}
          <h1 className="mt-6 text-[34px] md:text-6xl font-extrabold tracking-tight leading-[1.2] md:leading-[1.15] py-2 drop-shadow">
            <span className="block">{t.heroTitle1}</span>
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-yellow-200 to-cyan-200">
              {t.heroTitle2}
            </span>
          </h1>

          {/* Desc */}
          <p className="mx-auto mt-6 max-w-4xl text-base md:text-lg text-white/80 leading-relaxed">
            {t.heroDesc}
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm md:text-base font-semibold shadow-lg
                         bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95 transition"
            >
              {t.explore} <span className="ml-2">→</span>
            </a>

            <a
              href="#how"
              className="inline-flex items-center justify-center rounded-full border border-white/60 px-8 py-3 text-sm md:text-base font-semibold text-white hover:bg-white/10 transition"
            >
              {t.howItWorks}
            </a>
          </div>

          {/* Dots */}
          <div className="mt-12 flex items-center justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index
                    ? "w-10 bg-gradient-to-r from-emerald-300 to-cyan-300"
                    : "w-2.5 bg-white/40"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll arrow */}
      <a
        href="#features"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-white/90 hover:text-white transition"
        aria-label="Scroll down"
      >
        <ChevronDown className="animate-bounce" size={34} />
      </a>
    </section>
  );
}
