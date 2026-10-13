import React, { useMemo, useState } from "react";
import TopBar from "../components/TopBar";
import HeroCarousel from "../components/HeroCarousel";
import FeatureCard from "../components/FeatureCard";
import LanguageModal from "../components/LanguageModal";

import {
  Activity,
  Bug,
  LineChart,
  Sprout,
  Droplets,
  CloudSun,
  Bot,
  LayoutDashboard,
} from "lucide-react";

import { translations } from "../i18n/translations";
import { useAppSettings } from "../context/AppSettingsContext";

export default function LandingPage() {
  const { theme, toggleTheme, lang, setLang } = useAppSettings();
  const [openLang, setOpenLang] = useState(false);

  const t = useMemo(() => translations[lang], [lang]);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* HERO */}
      <div className="relative farmtool-bg">
        <TopBar
          theme={theme}
          onToggleTheme={toggleTheme}
          t={t}
          onOpenLanguages={() => setOpenLang(true)}
        />

        <HeroCarousel t={t} />
      </div>

      {/* Languages Modal */}
      <LanguageModal
        open={openLang}
        onClose={() => setOpenLang(false)}
        currentLang={lang}
        onSelectLang={(l) => {
          setLang(l);
          setOpenLang(false);
        }}
      />

      {/* FEATURES */}
      <section id="features" className="py-20 bg-white dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              {t.featuresTitle1}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-300 dark:to-cyan-300">
                {t.featuresTitle2}
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed">
              {t.featuresDesc}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard icon={Activity} title={t.featureCards[0].title} desc={t.featureCards[0].desc} />
            <FeatureCard icon={Bug} title={t.featureCards[1].title} desc={t.featureCards[1].desc} />
            <FeatureCard icon={LineChart} title={t.featureCards[2].title} desc={t.featureCards[2].desc} />
            <FeatureCard icon={Sprout} title={t.featureCards[3].title} desc={t.featureCards[3].desc} />
            <FeatureCard icon={Droplets} title={t.featureCards[4].title} desc={t.featureCards[4].desc} />
            <FeatureCard icon={CloudSun} title={t.featureCards[5].title} desc={t.featureCards[5].desc} />
            <FeatureCard icon={Bot} title={t.featureCards[6].title} desc={t.featureCards[6].desc} />
            <FeatureCard icon={LayoutDashboard} title={t.featureCards[7].title} desc={t.featureCards[7].desc} />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-20 bg-gray-50 dark:bg-gray-900/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-300 dark:to-cyan-300">
                {t.howTitle}
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-gray-600 dark:text-gray-300 text-base md:text-lg">
              {t.howDesc}
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.steps.map((s, idx) => (
              <Step key={idx} num={s.num} title={s.title} desc={s.desc} />
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section id="languages" className="py-20 bg-white dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-300 dark:to-cyan-300">
              {t.languagesTitle}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-gray-600 dark:text-gray-300 text-base md:text-lg">
            {t.languagesDesc}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {["English", "Hindi", "Telugu"].map((langName) => (
              <span
                key={langName}
                className="px-6 py-2 rounded-full font-semibold border
                           bg-emerald-50 text-emerald-700 border-emerald-200
                           dark:bg-emerald-400/10 dark:text-emerald-200 dark:border-emerald-400/20"
              >
                {langName}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900/40">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-300 dark:to-cyan-300">
              {t.aboutTitle}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-gray-600 dark:text-gray-300 text-base md:text-lg">
            {t.aboutDesc}
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white dark:bg-gray-950 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} FarmTool. All rights reserved.
          </p>
          <p className="text-gray-500 dark:text-gray-500 text-sm">{t.footerRight}</p>
        </div>
      </footer>
    </div>
  );
}

function Step({ num, title, desc }) {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white shadow p-8 text-left
                    dark:bg-gray-950/60 dark:border-white/10 dark:shadow-none">
      <p className="text-emerald-700 dark:text-emerald-300 font-bold">{num}</p>
      <h3 className="mt-2 text-2xl font-extrabold text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
        {desc}
      </p>
    </div>
  );
}
