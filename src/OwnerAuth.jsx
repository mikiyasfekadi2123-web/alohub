import React, { useState, useEffect } from "react";
import { getHomePageData } from "./api";

export default function OwnerAuth({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [allHotels, setAllHotels] = useState([]);
  const [selectedHotelForLogin, setSelectedHotelForLogin] = useState(null);

  useEffect(() => {
    // Fetch all hotels to enable the search feature before login.
    getHomePageData().then((data) => {
      setAllHotels(data.hotels);
    });
  }, []);

  const filteredHotels =
    searchTerm.trim() === ""
      ? []
      : allHotels.filter((hotel) =>
          hotel.title.toLowerCase().includes(searchTerm.toLowerCase()),
        );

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
    // If a hotel was pre-selected, pass it up on successful login.
    onAuthSuccess(selectedHotelForLogin);
  };

  const handleHotelSelect = (hotel) => {
    // Set the hotel for login context, don't authenticate yet.
    setSelectedHotelForLogin(hotel);
    setSearchTerm(""); // Hide search results
  };

  return (
    <div className="owner-auth-container">
      <div className="owner-hotel-search-card">
        <h2>Find Your Hotel</h2>
        <p>Search for your property to quickly access its dashboard.</p>
        <div className="hotel-search-container">
          <input
            className="hotel-search-input"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Enter your hotel name..."
          />
          {searchTerm && (
            <div className="search-results">
              {filteredHotels.length > 0 ? (
                filteredHotels.map((hotel) => (
                  <button
                    key={hotel.title}
                    className="search-result-item"
                    onClick={() => handleHotelSelect(hotel)}
                  >
                    {hotel.title}
                  </button>
                ))
              ) : (
                <div className="no-results">No hotels found.</div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="owner-auth-card">
        {selectedHotelForLogin && (
          <div className="selected-hotel-login-header">
            <p>
              Login to manage <strong>{selectedHotelForLogin.title}</strong>
            </p>
            <button onClick={() => setSelectedHotelForLogin(null)}>
              Change Hotel
            </button>
          </div>
        )}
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
          {isLogin && (
            <a href="#" className="forgot-password-link">
              Forgot password?
            </a>
          )}
        </form>
        <div className="auth-toggle">
          <button onClick={() => setIsLogin(!isLogin)}>
            {isLogin
              ? "Need an account? Register"
              : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
}
