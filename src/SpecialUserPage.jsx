import React, { useState } from "react";

const rideOptions = [
  {
    title: "Airport pickup",
    description:
      "A hotel-arranged vehicle welcomes you at the terminal and takes you directly to your stay.",
    vehicle: "Sedan / SUV",
    timing: "Instant pickup",
  },
  {
    title: "City transfer",
    description:
      "Travel from the hotel to business districts, restaurants, or conference venues in comfort.",
    vehicle: "Premium van",
    timing: "Flexible scheduling",
  },
  {
    title: "Hotel-to-hotel shuttle",
    description:
      "Move between partner properties or travel hubs with a reliable shuttle package.",
    vehicle: "Shared shuttle",
    timing: "Daily departures",
  },
];

const partnerHotels = [
  "Skyline Residence · airport shuttle available",
  "Garden Park Suites · executive transfer service",
  "Lakeview Inn · local city ride package",
  "Golden Plaza Hotel · 24/7 concierge rides",
];

export default function SpecialUserPage({ onNavigateHome, onNavigateContact }) {
  const [formData, setFormData] = useState({
    name: "",
    hotel: "",
    pickup: "",
    vehicle: "Sedan",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="special-page">
      <section className="special-hero">
        <p className="eyebrow">Special traveler experience</p>
        <h1>Ride with your hotel from arrival to check-in.</h1>
        <p className="hero-text">
          AloHub’s special-user experience brings together accommodations and
          hotel-owned transport so travelers can book a stay and a vehicle in
          one smooth flow.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="button primary"
            onClick={onNavigateHome}
          >
            Back to home
          </button>
          <button
            type="button"
            className="button secondary"
            onClick={onNavigateContact}
          >
            Contact support
          </button>
        </div>
      </section>

      <section className="special-grid">
        <article className="special-card feature-card">
          <p className="special-pill">Why this matters</p>
          <h2>Hotels offer direct rides for a safer, simpler arrival.</h2>
          <p>
            Guests can request a pickup from the airport, bus terminal, or city
            center and arrive at their hotel without the stress of searching for
            a taxi or negotiating a fare.
          </p>
          <ul className="about-list">
            <li>
              <strong>Door-to-door transfer</strong>
              <span>
                Hotel drivers meet guests and take them straight to the
                property.
              </span>
            </li>
            <li>
              <strong>Vehicle choices</strong>
              <span>
                Choose from sedans, SUVs, vans, or shuttle options depending on
                group size.
              </span>
            </li>
            <li>
              <strong>Trip-ready convenience</strong>
              <span>
                Book the ride with the stay so travel plans stay coordinated.
              </span>
            </li>
          </ul>
        </article>

        <article className="special-card feature-card">
          <p className="special-pill">Ride options</p>
          <div className="ride-options">
            {rideOptions.map((option) => (
              <div key={option.title} className="ride-option-card">
                <h3>{option.title}</h3>
                <p>{option.description}</p>
                <span>{option.vehicle}</span>
                <small>{option.timing}</small>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="special-steps">
        <h2>Partner hotels with ride support</h2>
        <div className="partner-list">
          {partnerHotels.map((hotel) => (
            <div key={hotel} className="partner-item">
              {hotel}
            </div>
          ))}
        </div>
      </section>

      <section className="special-form-card feature-card">
        <h2>Request a hotel ride</h2>
        <p>
          Tell us your arrival details and the hotel will confirm the ride for
          you.
        </p>
        <form className="special-form" onSubmit={handleSubmit}>
          <label>
            Traveler name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </label>
          <label>
            Hotel name
            <input
              type="text"
              name="hotel"
              value={formData.hotel}
              onChange={handleChange}
              placeholder="Which hotel?"
              required
            />
          </label>
          <label>
            Pickup location
            <input
              type="text"
              name="pickup"
              value={formData.pickup}
              onChange={handleChange}
              placeholder="Airport, station, or landmark"
              required
            />
          </label>
          <label>
            Preferred vehicle
            <select
              name="vehicle"
              value={formData.vehicle}
              onChange={handleChange}
            >
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Van">Van</option>
              <option value="Shuttle">Shuttle</option>
            </select>
          </label>
          <label>
            Notes
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              placeholder="Flight number, luggage needs, or special request"
            />
          </label>
          <button type="submit" className="button primary full-width">
            Request ride
          </button>
          {submitted ? (
            <div className="success-message">
              Your ride request has been prepared. The hotel team will contact
              you shortly.
            </div>
          ) : null}
        </form>
      </section>
    </main>
  );
}
