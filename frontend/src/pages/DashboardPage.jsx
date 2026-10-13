import React, { useState } from "react";

import AppShell from "../ui/AppShell";
import DashboardHome from "../ui/DashboardHome";

// =====================================================
// CROP HEALTH SCREENS
// =====================================================

import DiseaseDetection from "../ui/DiseaseDetection";
import WeedDetection from "../ui/WeedDetection";
import FertilizerRecommendation from "../ui/FertilizerRecommendation";
import YieldPrediction from "../ui/YieldPrediction";

// =====================================================
// AI ASSISTANT
// =====================================================

import AIAssistant from "../ui/AIAssistant";

export default function DashboardPage() {

  const [active, setActive] = useState("dashboard");

  // =====================================================
  // PAGE TITLES
  // =====================================================

  const pageTitleMap = {
    dashboard: "Dashboard",

    "crop-disease": "Disease Detection",

    "crop-weed": "Weed Detection",

    "crop-fertilizer": "Fertilizer Recommendation",

    "crop-yield": "Crop Yield Prediction",

    ai: "AI Assistant",
  };

  return (
    <AppShell
      active={active}
      onChangeActive={setActive}
      pageTitle={pageTitleMap[active] || "Dashboard"}
    >

      {/* =================================================
          DASHBOARD HOME
      ================================================= */}

      {active === "dashboard" && (
        <DashboardHome
          onChangeActive={setActive}
        />
      )}

      {/* =================================================
          CROP HEALTH
      ================================================= */}

      {active === "crop-disease" && (
        <DiseaseDetection />
      )}

      {active === "crop-weed" && (
        <WeedDetection />
      )}

      {active === "crop-fertilizer" && (
        <FertilizerRecommendation />
      )}

      {active === "crop-yield" && (
        <YieldPrediction />
      )}

      {/* =================================================
          AI ASSISTANT
      ================================================= */}

      {active === "ai" && (
        <AIAssistant />
      )}

    </AppShell>
  );
}