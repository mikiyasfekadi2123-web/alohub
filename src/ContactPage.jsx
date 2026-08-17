import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const navigate = useNavigate();
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p className="eyebrow">Contact AloHub</p>
        <h1>Reach our team for bookings, partnerships, or support.</h1>
        <p className="hero-text">
          Whether you are a traveler with a question or a hotel owner looking to
          join the platform, we are here to help.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="button primary"
            onClick={() => navigate("/")}
          >
            Back to home
          </button>
          <button
            type="button"
            className="button secondary"
            onClick={() => navigate("/about")}
          >
            About AloHub
          </button>
        </div>
      </section>

      <section className="contact-grid">
        <article className="contact-card feature-card">
          <h2>Get in touch</h2>
          <ul className="contact-list">
            <li>
              <strong>Email</strong>
              <span>support@alohub.com</span>
            </li>
            <li>
              <strong>Phone</strong>
              <span>+251 911 234 567</span>
            </li>
            <li>
              <strong>Location</strong>
              <span>Addis Ababa, Ethiopia</span>
            </li>
          </ul>
        </article>

        <article className="contact-card feature-card">
          <h2>Send us a message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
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
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can we help?"
                rows="5"
                required
              />
            </label>
            <button type="submit" className="button primary full-width">
              Send message
            </button>
            {submitted ? (
              <p className="success-message">
                Thanks! Your message has been received.
              </p>
            ) : null}
          </form>
        </article>
      </section>
    </main>
  );
}
