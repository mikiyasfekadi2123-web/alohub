import React, { useState, useMemo } from "react";
import OwnerAuth from "./OwnerAuth.jsx";

export default function OwnerPortal({
  hotels,
  orders,
  onUpdateStatus,
  onUpdateHotelInfo,
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editableHotel, setEditableHotel] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");

  const handleAuthSuccess = (hotel) => {
    setIsAuthenticated(true);
    setSelectedHotel(hotel);
    setEditableHotel(hotel); // Initialize editable state
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setSelectedHotel(null);
    setEditableHotel(null);
  };

  const handleAcceptOrder = (orderId) => {
    onUpdateStatus(orderId, "Accepted");
  };

  const handleDeclineOrder = (orderId) => {
    onUpdateStatus(orderId, "Declined");
  };

  const handleHotelChange = (field, value) => {
    setEditableHotel((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Update the hotel in the global state (App.jsx)
    onUpdateHotelInfo(editableHotel);
    // Also update local state
    setSelectedHotel(editableHotel);
    setIsEditing(false);
  };

  const handleSendMessage = (customerName, customerPhone) => {
    alert(
      `Sending message to ${customerName} at ${customerPhone}: "Your booking status has been updated."`,
    );
    // In a real app, this would be an API call to send an SMS/email/in-app message
  };

  const dashboardStats = useMemo(() => {
    const completedOrders = orders.filter((o) => o.status === "Accepted");
    const pendingOrders = orders.filter((o) => o.status === "Pending");
    const totalRevenue = completedOrders.reduce(
      (sum, order) => sum + order.totalPrice,
      0,
    );
    const totalCommission = totalRevenue * 0.1; // 10% commission

    return {
      newOrders: pendingOrders.length,
      completedOrders: completedOrders.length,
      totalRevenue: totalRevenue.toFixed(2),
      totalCommission: totalCommission.toFixed(2),
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (filterStatus === "All") {
      return orders;
    }
    // Filter orders specific to the selected hotel
    return orders.filter(
      (order) =>
        order.hotelTitle === selectedHotel.title &&
        order.status === filterStatus,
    );
  }, [orders, filterStatus]);

  if (!isAuthenticated || !selectedHotel) {
    return <OwnerAuth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <main className="owner-portal">
      <section className="owner-dashboard">
        <div className="dashboard-header">
          <h2>Dashboard: {selectedHotel.title}</h2>
          <button onClick={handleLogout} className="button secondary">
            Logout
          </button>
        </div>

        <div className="dashboard-stats-grid">
          <div className="stat-card">
            <h4>New Orders</h4>
            <p>{dashboardStats.newOrders}</p>
          </div>
          <div className="stat-card">
            <h4>Completed Orders</h4>
            <p>{dashboardStats.completedOrders}</p>
          </div>
          <div className="stat-card">
            <h4>Total Revenue</h4>
            <p>${dashboardStats.totalRevenue}</p>
          </div>
          <div className="stat-card">
            <h4>Commission Paid</h4>
            <p>${dashboardStats.totalCommission}</p>
          </div>
        </div>

        <div className="dashboard-content-grid">
          <div className="content-card">
            <h3>Manage Hotel Information</h3>
            {isEditing ? (
              <div className="edit-hotel-form">
                <label>
                  Hotel Name
                  <input
                    type="text"
                    value={editableHotel.title}
                    onChange={(e) => handleHotelChange("title", e.target.value)}
                  />
                </label>
                <label>
                  Base Price ($/night)
                  <input
                    type="number"
                    value={editableHotel.basePrice}
                    onChange={(e) =>
                      handleHotelChange("basePrice", parseFloat(e.target.value))
                    }
                  />
                </label>
                <div className="edit-actions">
                  <button onClick={handleSave} className="button primary">
                    Save
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="button secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="hotel-info-display">
                <p>
                  <strong>Location:</strong> {selectedHotel.location}
                </p>
                <p>
                  <strong>Base Price:</strong> ${selectedHotel.basePrice}/night
                </p>
                <button onClick={() => setIsEditing(true)} className="button">
                  Edit Information
                </button>
              </div>
            )}
          </div>

          <div className="content-card orders-section">
            <div className="orders-header">
              <h3>Incoming Orders</h3>
              <div className="order-filter-buttons">
                <button
                  className={filterStatus === "All" ? "active" : ""}
                  onClick={() => setFilterStatus("All")}
                >
                  All
                </button>
                <button
                  className={filterStatus === "Pending" ? "active" : ""}
                  onClick={() => setFilterStatus("Pending")}
                >
                  Pending
                </button>
                <button
                  className={filterStatus === "Accepted" ? "active" : ""}
                  onClick={() => setFilterStatus("Accepted")}
                >
                  Accepted
                </button>
                <button
                  className={filterStatus === "Declined" ? "active" : ""}
                  onClick={() => setFilterStatus("Declined")}
                >
                  Declined
                </button>
              </div>
            </div>
            <div className="order-list">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  // Only show orders for the currently selected hotel
                  <div key={order.id} className="order-card">
                    <div className="order-card-header">
                      <h4>{order.customerName}</h4>
                      <span
                        className={`status-pill status-${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <div className="order-card-body">
                      <p>
                        <strong>Room:</strong> {order.roomType}
                      </p>
                      <p>
                        <strong>Check-in:</strong> {order.checkIn}
                      </p>
                      <p>
                        <strong>Phone:</strong> {order.customerPhone || "N/A"}
                      </p>
                      <p>
                        <strong>Booking ID:</strong> {order.id}
                      </p>
                    </div>
                    {order.status === "Pending" && (
                      <div className="order-actions">
                        <button
                          onClick={() => handleAcceptOrder(order.id)}
                          className="button primary small"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleDeclineOrder(order.id)}
                          className="button danger small"
                        >
                          Decline
                        </button>
                        <button
                          onClick={() =>
                            handleSendMessage(
                              order.customerName,
                              order.customerPhone,
                            )
                          }
                          className="button secondary small"
                        >
                          Message Customer
                        </button>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p>
                  No {filterStatus !== "All" ? filterStatus.toLowerCase() : ""}{" "}
                  orders found.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
