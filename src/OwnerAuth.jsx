import React, { useState } from "react";

export default function OwnerAuth({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    // Basic validation
    if (!formData.email || !formData.password) {
      setError("Email and password are required.");
      return;
    }
    if (!isLogin && !formData.name) {
      setError("Name is required for registration.");
      return;
    }
    // Simulate successful auth
    onAuthSuccess();
  };

  return (
    <div className="owner-auth-container">
      <div className="owner-auth-card">
        <h2>{isLogin ? "Owner Login" : "Owner Registration"}</h2>
        <p>
          {isLogin
            ? "Access your dashboard to manage properties."
            : "Create an account to list your hotel on AloHub."}
        </p>
        <form onSubmit={handleSubmit} className="owner-auth-form">
          {!isLogin && (
            <label>
              Full Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
              />
            </label>
          )}
          <label>
            Email Address
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </label>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="button primary full-width">
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>
        <div className="auth-toggle">
          <button onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Need an account? Register" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
}