import React from "react";
import { useNavigate } from "react-router-dom";

const highlights = [
  {
    title: "Advanced search and filters",
    description:
      "Guests can search by location, price range, star rating, and amenities to find the right stay in seconds.",
  },
  {
    title: "Low 2% commission",
    description:
      "Hotel owners pay only a low 2% commission on successful bookings, with no upfront software or marketing fees.",
  },
  {
    title: "Interactive map discovery",
    description:
      "Travelers can explore nearby listings visually and compare properties with a simple map-based experience.",
  },
];

const steps = [
  {
    title: "Discover stays",
    description:
      "Travelers browse curated hotels, compare room options, and view details from one central platform.",
  },
  {
    title: "Book with confidence",
    description:
      "Guests select dates, review availability, and complete reservations through a smooth booking flow.",
  },
  {
    title: "Grow with AloHub",
    description:
      "Owners list properties, manage rates, and track bookings while paying a simple 2% commission on completed stays.",
  },
];

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.7 3h2.1a4.6 4.6 0 0 0 4.6 4.6v2.3a6.8 6.8 0 0 1-4.6-1.5v8.2a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v2.5a3.2 3.2 0 1 0 2.3 3.1V3Z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m8.5 13.1 2.7 2.6 4.5-6.6 3.6-8.2-8.8 6.5-4.2 1.8 2.3 2.4Z" />
      <path d="m8.5 13.1 2.7 2.6 4.5-6.6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1.1" />
    </svg>
  );
}

export default function AboutPage() {
  const navigate = useNavigate();
  return (
    <main className="about-page">
      <section className="about-hero">
        <p className="eyebrow">About AloHub</p>
        <h1>A smarter way to discover, compare, and book hotels.</h1>
        <p className="hero-text">
          AloHub brings hotel discovery, booking, and owner tools together in
          one place so travelers can find the right stay fast and hoteliers can
          grow without heavy upfront costs.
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
            onClick={() => navigate("/contact")}
          >
            Contact us
          </button>
        </div>
      </section>

      <section className="about-grid">
        <article className="about-card feature-card">
          <h2>Core features</h2>
          <p>
            AloHub combines advanced search, interactive maps, and a simple
            booking experience so users can move from discovery to reservation
            in just a few steps.
          </p>
          <div className="commission-pill">
            Low 2% commission on completed bookings
          </div>
        </article>

        <article className="about-card feature-card">
          <h2>Why hotels choose AloHub</h2>
          <ul className="about-list">
            {highlights.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="about-steps">
        <h2>How it works</h2>
        <div className="feature-grid">
          {steps.map((step) => (
            <article className="feature-card" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="about-footer">
        <p>Follow AloHub</p>
        <div className="social-links">
          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
          >
            <TikTokIcon />
          </a>
          <a
            href="https://t.me/"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
          >
            <TelegramIcon />
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
        </div>
      </footer>
    </main>
  );
}
