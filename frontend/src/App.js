// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import CropHealth from "./pages/CropHealth";
import SmartCultivation from "./pages/SmartCultivation";
import YieldPredictions from "./pages/YieldPredictions";
import FieldManagement from "./pages/FieldManagement";
import SettingsPage from "./pages/SettingsPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* App pages with layout */}
        <Route path="/app" element={<DashboardLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="crop-health" element={<CropHealth />} />
          <Route path="smart-cultivation" element={<SmartCultivation />} />
          <Route path="yield-predictions" element={<YieldPredictions />} />
          <Route path="fields" element={<FieldManagement />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
