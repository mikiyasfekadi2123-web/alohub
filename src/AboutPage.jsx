import React from "react";

const highlights = [
  {
    title: "Zero upfront listing cost",
    description:
      "Hotel owners can showcase their property without paying for expensive software setup or marketing fees.",
  },
  {
    title: "Low 10% commission",
    description:
      "We keep the model simple: owners pay only a low 10% commission on completed bookings, making growth affordable.",
  },
  {
    title: "Trusted traveler experience",
    description:
      "Guests can compare stays, check amenities, and book confidently from one centralized platform.",
  },
];

const steps = [
  {
    title: "List your property",
    description:
      "Register your hotel, add room details, pricing, and availability in a few steps.",
  },
  {
    title: "Receive bookings",
    description:
      "Travelers discover your listing through search, map view, and featured promotions.",
  },
  {
    title: "Pay only on success",
    description:
      "AloHub charges a low 10% commission only when a booking is completed successfully.",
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

export default function AboutPage({ onNavigateHome }) {
  return (
    <main className="about-page">
      <section className="about-hero">
        <p className="eyebrow">About AloHub</p>
        <h1>
          Connecting travelers and hotel owners through one smart platform.
        </h1>
        <p className="hero-text">
          AloHub brings accommodations, pricing, and booking details together in
          one place so guests can discover stays quickly and owners can grow
          without heavy upfront costs.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="button primary"
            onClick={onNavigateHome}
          >
            Back to home
          </button>
        </div>
      </section>

      <section className="about-grid">
        <article className="about-card feature-card">
          <h2>Why AloHub exists</h2>
          <p>
            We help travelers avoid scattered listings and help hotels reach new
            guests without the burden of costly digital marketing campaigns.
          </p>
          <div className="commission-pill">
            Low 10% commission on completed bookings
          </div>
        </article>

        <article className="about-card feature-card">
          <h2>What makes us different</h2>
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
