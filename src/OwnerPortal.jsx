import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import OwnerAuth from "./OwnerAuth";

// Mock data for the owner portal
const ownerData = {
  earnings: {
    total: 7850,
    month: 1200,
    commission: 157,
  },
  bookings: [
    { id: "BK001", guest: "John D.", hotel: "Skyline Residence", dates: "Aug 18-20", total: 450 },
    { id: "BK002", guest: "Jane S.", hotel: "Skyline Residence", dates: "Aug 22-25", total: 680 },
    { id: "BK003", guest: "Mike R.", hotel: "Skyline Residence", dates: "Sep 01-03", total: 510 },
  ],
  properties: [
    { name: "Skyline Residence", status: "Listed", rooms: 25, rate: "$98/night" },
    { name: "Downtown Suites", status: "Pending", rooms: 15, rate: "$75/night" },
  ],
};

export default function OwnerPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const handleAuthSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <OwnerAuth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <main className="owner-portal-page">
      <section className="owner-hero">
        <p className="eyebrow">Hotel Owner Portal</p>
        <h1>Welcome, Hotel Manager</h1>
        <p className="hero-text">
          Manage your properties, track bookings, and view your earnings from one dashboard.
        </p>
        <div className="hero-actions">
          <button type="button" className="button secondary" onClick={() => navigate("/")}>
            Back to Main Site
          </button>
          <button type="button" className="button secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </section>

      <section className="owner-dashboard-grid">
        <article className="dashboard-card">
          <h3>Total Earnings</h3>
          <p className="stat">${ownerData.earnings.total.toLocaleString()}</p>
          <small>All-time revenue from bookings</small>
        </article>
        <article className="dashboard-card">
          <h3>This Month</h3>
          <p className="stat">${ownerData.earnings.month.toLocaleString()}</p>
          <small>Revenue for August 2026</small>
        </article>
        <article className="dashboard-card">
          <h3>Commission Owed</h3>
          <p className="stat">${ownerData.earnings.commission.toLocaleString()}</p>
          <small>2% of total earnings</small>
        </article>
      </section>

      <section className="owner-section-panel">
        <h2>Recent Bookings</h2>
        <p>A summary of the latest reservations made for your properties.</p>
        <table className="owner-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Guest</th>
              <th>Hotel</th>
              <th>Dates</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {ownerData.bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.guest}</td>
                <td>{booking.hotel}</td>
                <td>{booking.dates}</td>
                <td>${booking.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="owner-section-panel">
        <h2>My Properties</h2>
        <p>Manage your listed hotels and add new ones.</p>
        <table className="owner-table">
          <thead>
            <tr>
              <th>Property Name</th>
              <th>Status</th>
              <th>Rooms</th>
              <th>Base Rate</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ownerData.properties.map((prop) => (
              <tr key={prop.name}>
                <td>{prop.name}</td>
                <td><span className={`status-pill ${prop.status.toLowerCase()}`}>{prop.status}</span></td>
                <td>{prop.rooms}</td>
                <td>{prop.rate}</td>
                <td><button className="button-small">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="button primary" style={{ marginTop: '1rem' }}>Add New Property</button>
      </section>
    </main>
  );
}