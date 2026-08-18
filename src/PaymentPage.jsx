import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const paymentOptions = [
  { id: "telebirr", name: "Telebirr" },
  { id: "cbe", name: "CBE Birr" },
  { id: "boa", name: "Bank of Abyssinia" },
  { id: "awash", name: "Awash Bank" },
];

export default function PaymentPage({ onNewOrder }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { hotel, room, price } = location.state || {};
  const [paymentStatus, setPaymentStatus] = useState("pending");
  const [selectedPayment, setSelectedPayment] = useState("telebirr");
  const [numberOfNights, setNumberOfNights] = useState(1);
  const [paymentDetails, setPaymentDetails] = useState({
    customerName: "",
    customerPhone: "",
    telebirrPhone: "",
    accountNumber: "",
    idFile: null,
    password: "",
  });
  const [formError, setFormError] = useState("");

  if (!hotel) {
    return (
      <main className="payment-page">
        <h2>Invalid Reservation</h2>
        <p>No hotel details found. Please start again.</p>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </main>
    );
  }

  // Calculate fees
  const basePrice = price * numberOfNights;
  const discountPercentage = 2;
  const commissionPercentage = 10;

  const discountAmount = (basePrice * discountPercentage) / 100;
  const finalPrice = basePrice - discountAmount;

  const handleDetailChange = (field, value) => {
    setPaymentDetails((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (event) => {
    setPaymentDetails((prev) => ({ ...prev, idFile: event.target.files[0] }));
  };

  const handlePayment = () => {
    // Simple validation
    if (!paymentDetails.customerName || !paymentDetails.customerPhone) {
      setFormError("Please enter your name and phone number.");
      return;
    }
    if (!paymentDetails.password) {
      setFormError("Password is required to confirm your payment.");
      return;
    }
    setFormError(""); // Clear error on success
    setPaymentStatus("processing");

    // Create a new order object to notify the owner portal
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-4)}`, // Simple unique ID
      customerName: paymentDetails.customerName || "N/A",
      customerPhone: paymentDetails.customerPhone,
      roomType: room,
      hotelTitle: hotel.title, // Add hotel title for owner portal filtering
      checkIn: new Date().toISOString().split("T")[0], // Placeholder
      checkOut: new Date(Date.now() + numberOfNights * 86400000)
        .toISOString()
        .split("T")[0], // Placeholder
      totalPrice: finalPrice,
      status: "Pending",
    };

    // Simulate API call to a payment gateway
    setTimeout(() => {
      setPaymentStatus("success");
      onNewOrder(newOrder); // Notify the App component of the new order
    }, 2000);
  };

  if (paymentStatus === "success") {
    return (
      <main className="payment-page">
        <div className="receipt-card">
          <h2>Payment Successful!</h2>
          <p>Your booking is confirmed. Here is your receipt:</p>
          <h3>{hotel.title}</h3>
          <p>Room: {room}</p>
          <p>Duration: {numberOfNights} night(s)</p>
          <p>
            <strong>Total Paid: ${finalPrice.toFixed(2)}</strong> (includes a $
            {discountAmount.toFixed(2)} discount)
          </p>
          <hr />
          <div className="receipt-details">
            <p>
              Payment Method:{" "}
              {paymentOptions.find((p) => p.id === selectedPayment)?.name}
            </p>
            {selectedPayment === "telebirr" && (
              <p>Telebirr Phone: {paymentDetails.telebirrPhone}</p>
            )}
            {selectedPayment !== "telebirr" && (
              <p>Account No: {paymentDetails.accountNumber}</p>
            )}
          </div>
          <p>Thank you for booking with AloHub!</p>
          <p>A confirmation email has been sent to you.</p>
          <button onClick={() => navigate("/")}>Back to Home</button>
        </div>
      </main>
    );
  }

  return (
    <main className="payment-page">
      <section className="payment-summary">
        <h2>Complete Your Booking</h2>
        <p>
          You are booking the <strong>{room}</strong> room at{" "}
          <strong>{hotel.title}</strong>.
        </p>

        <div className="customer-details-section">
          <h4>Your Information</h4>
          <label>
            Full Name
            <input
              type="text"
              placeholder="Enter your full name"
              value={paymentDetails.customerName}
              onChange={(e) =>
                handleDetailChange("customerName", e.target.value)
              }
            />
          </label>
          <label>
            Contact Phone Number
            <input
              type="tel"
              placeholder="+251 9XX XXX XXX"
              value={paymentDetails.customerPhone}
              onChange={(e) =>
                handleDetailChange("customerPhone", e.target.value)
              }
            />
          </label>
        </div>

        <div className="booking-duration">
          <label>
            Number of Nights
            <select
              value={numberOfNights}
              onChange={(e) => setNumberOfNights(parseInt(e.target.value))}
            >
              {[...Array(10).keys()].map((i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="price-details">
          <p>
            Subtotal: ${basePrice.toFixed(2)} for {numberOfNights} night(s)
          </p>
          <p>Your 2% Discount: -${discountAmount.toFixed(2)}</p>
          <p>
            <strong>Total to Pay: ${finalPrice.toFixed(2)}</strong>
          </p>
        </div>

        <p>You are eligible for a 2% discount on your booking!</p>

        <div className="payment-options">
          <h4>Select a Payment Method</h4>
          <div className="payment-methods-grid">
            {paymentOptions.map((option) => (
              <button
                key={option.id}
                className={`payment-option-btn ${
                  selectedPayment === option.id ? "selected" : ""
                }`}
                onClick={() => setSelectedPayment(option.id)}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>

        <div className="payment-input-section">
          {selectedPayment === "telebirr" ? (
            <label>
              Telebirr Phone Number
              <input
                type="tel"
                placeholder="+251 9XX XXX XXX"
                value={paymentDetails.telebirrPhone}
                onChange={(e) =>
                  handleDetailChange("telebirrPhone", e.target.value)
                }
              />
            </label>
          ) : (
            <>
              <label>
                Bank Account Number
                <input
                  type="text"
                  placeholder="Your account number"
                  value={paymentDetails.accountNumber}
                  onChange={(e) =>
                    handleDetailChange("accountNumber", e.target.value)
                  }
                />
              </label>
              <label>
                Upload Payment Receipt/ID
                <input type="file" onChange={handleFileChange} />
              </label>
              <p className="upload-info">
                Please upload a screenshot of your transfer confirmation.
              </p>
            </>
          )}
        </div>

        <div className="password-confirmation-section">
          <h4>Confirm Payment</h4>
          <p>Enter your password to authorize this transaction.</p>
          <label>
            Your Password
            <input
              type="password"
              placeholder="••••••••"
              value={paymentDetails.password}
              onChange={(e) => handleDetailChange("password", e.target.value)}
            />
          </label>
        </div>

        {formError && <p className="error-message">{formError}</p>}

        <button
          onClick={handlePayment}
          disabled={
            paymentStatus === "processing" || !paymentDetails.customerName
          }
        >
          {paymentStatus === "processing"
            ? "Processing..."
            : `Pay $${finalPrice.toFixed(2)} Now`}
        </button>
      </section>
    </main>
  );
}
