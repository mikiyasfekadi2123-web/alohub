import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";
import ContactPage from "./ContactPage";
import SpecialUserPage from "./SpecialUserPage";
import OwnerPortal from "./OwnerPortal.jsx";
import PaymentPage from "./PaymentPage";
import NavBar from "./NavBar"; // Assuming NavBar exists and is correctly imported
import { getHomePageData } from "./api"; // Import the API function

// Mock data for incoming orders, moved to the top-level component
const initialOrders = [
  {
    id: "ORD-001",
    customerName: "Abebe Kebede",
    roomType: "Couple",
    checkIn: "2026-08-20",
    checkOut: "2026-08-22",
    totalPrice: 235.2,
    status: "Pending",
  },
  {
    id: "ORD-002",
    customerName: "Fatuma Ahmed",
    roomType: "Family",
    checkIn: "2026-08-21",
    checkOut: "2026-08-23",
    totalPrice: 294.0,
    status: "Pending",
  },
  {
    id: "ORD-003",
    customerName: "John Smith",
    roomType: "Single",
    checkIn: "2026-09-01",
    checkOut: "2026-09-05",
    totalPrice: 313.6,
    status: "Accepted",
  },
];

export default function App() {
  const navigate = useNavigate();
  const [allHotels, setAllHotels] = useState([]);
  const [orders, setOrders] = useState(initialOrders);
  const [customerNotification, setCustomerNotification] = useState(null);

  // Fetch initial hotel data
  useEffect(() => {
    getHomePageData().then((data) => {
      setAllHotels(data.hotels);
    });
  }, []);

  // Clear customer notification after a few seconds
  useEffect(() => {
    if (customerNotification) {
      const timer = setTimeout(() => {
        setCustomerNotification(null);
      }, 5000); // Notification disappears after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [customerNotification]);

  const handleNewOrder = (newOrder) => {
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order,
      ),
    );
    if (newStatus === "Accepted") {
      const acceptedOrder = orders.find((order) => order.id === orderId);
      if (acceptedOrder) {
        setCustomerNotification(
          `Your booking (ID: ${acceptedOrder.id}) for ${acceptedOrder.roomType} at ${acceptedOrder.hotelTitle} has been Accepted!`,
        );
      }
    }
  };

  const handleUpdateHotelInfo = (updatedHotel) => {
    setAllHotels((prevHotels) =>
      prevHotels.map((hotel) =>
        hotel.title === updatedHotel.title ? updatedHotel : hotel,
      ),
    );
  };

  return (
    <>
      <NavBar onNavigate={navigate} />
      {customerNotification && (
        <div className="customer-notification-banner">
          {customerNotification}
        </div>
      )}
      <Routes>
        <Route path="/" element={<HomePage hotels={allHotels} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/special" element={<SpecialUserPage />} />
        <Route
          path="/owner"
          element={
            <OwnerPortal
              hotels={allHotels} // Pass all hotels to OwnerPortal
              orders={orders}
              onUpdateStatus={handleUpdateOrderStatus}
              onUpdateHotelInfo={handleUpdateHotelInfo}
            />
          }
        />
        <Route
          path="/payment"
          element={<PaymentPage onNewOrder={handleNewOrder} />}
        />
        {/* Add a catch-all route for 404 or redirect to home */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}
