// src/pages/LandingPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <header className="landing-header">
        <div className="landing-logo" onClick={() => navigate("/")}>
          <div className="logo-icon">🌿</div>
          <div className="logo-text">
            <div className="logo-title">SMART FARM</div>
            <div className="logo-subtitle">AGILE AGRO TECH</div>
          </div>
        </div>
        <div className="landing-header-right">
          <button className="text-link" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="primary-btn" onClick={() => navigate("/signup")}>
            Get Started
          </button>
        </div>
      </header>

      <section className="landing-body">
        <div className="landing-hero-text">
          <div className="pill">Powered by AI &amp; Big Data Analytics</div>
          <h1>
            AI-Powered <br />
            <span className="highlight">Crop Health Monitoring</span>
            <br /> &amp; Smart Cultivation
          </h1>
          <p>
            Transform your farming with intelligent disease detection,
            precision fertilizer recommendations, and accurate yield
            predictions — all from a single dashboard.
          </p>

          <ul className="landing-list">
            <li>Detect diseases early with 95% accuracy</li>
            <li>Reduce fertilizer costs by up to 30%</li>
            <li>Increase crop yield with data-driven insights</li>
            <li>Monitor all your fields from one dashboard</li>
          </ul>

          <div className="landing-actions">
            <button
              className="primary-btn"
              onClick={() => navigate("/signup")}
            >
              Start Free Trial
            </button>
            <button className="ghost-btn">Watch Demo ▶</button>
          </div>
        </div>

        <div className="landing-hero-cards">
          <div className="feature-card">
            <h3>Crop Health Monitoring</h3>
            <p>AI-powered disease and weed detection from images.</p>
          </div>
          <div className="feature-card">
            <h3>Smart Cultivation</h3>
            <p>Intelligent fertilizer &amp; cultivation recommendations.</p>
          </div>
          <div className="feature-card">
            <h3>Yield Predictions</h3>
            <p>Big data analytics for accurate yield forecasting.</p>
          </div>
          <div className="feature-card">
            <h3>Field Management</h3>
            <p>Track and manage all your agricultural fields.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
