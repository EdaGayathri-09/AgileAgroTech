// src/pages/LoginPage.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/app/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">🌿 SMART FARM</div>
        <h1>Welcome to SMART FARM</h1>
        <p className="auth-subtitle">Sign in to continue</p>

        <button className="google-btn">Continue with Google</button>

        <div className="divider">
          <span>OR</span>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email</label>
          <input type="email" placeholder="you@example.com" required />

          <label>Password</label>
          <input type="password" placeholder="••••••••" required />

          <button type="submit" className="primary-btn auth-submit">
            Sign in
          </button>
        </form>

        <div className="auth-footer-row">
          <button className="text-link">Forgot password?</button>
          <span>
            Need an account?{" "}
            <Link to="/signup" className="text-link">
              Sign up
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
