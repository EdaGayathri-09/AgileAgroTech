// src/pages/SignupPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/app/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <button
          className="text-link back-link"
          onClick={() => navigate("/login")}
        >
          ← Back to sign in
        </button>

        <h1>Create your account</h1>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email</label>
          <input type="email" placeholder="you@example.com" required />

          <label>Password</label>
          <input type="password" placeholder="Min. 8 characters" required />

          <label>Confirm Password</label>
          <input type="password" placeholder="Re-enter password" required />

          <button type="submit" className="primary-btn auth-submit">
            Create account
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;
