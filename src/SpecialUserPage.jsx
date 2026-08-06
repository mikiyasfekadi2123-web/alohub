import React, { useState } from "react";
import { getRideEstimateFromLocation } from "./locationUtils";

const rideOptions = [
  {
    title: "Airport pickup",
    description:
      "A hotel-arranged vehicle welcomes you at the terminal and takes you directly to your stay.",
    vehicle: "Sedan / SUV",
    timing: "Instant pickup",
    price: "$18",
  },
  {
    title: "City transfer",
    description:
      "Travel from the hotel to business districts, restaurants, or conference venues in comfort.",
    vehicle: "Premium van",
    timing: "Flexible scheduling",
    price: "$25",
  },
  {
    title: "Hotel-to-hotel shuttle",
    description:
      "Move between partner properties or travel hubs with a reliable shuttle package.",
    vehicle: "Shared shuttle",
    timing: "Daily departures",
    price: "$14",
  },
];

const countryOptions = [{ value: "ethiopia", label: "Ethiopia" }];

const regionOptions = [
  { value: "all", label: "All regions" },
  { value: "addis-ababa", label: "Addis Ababa" },
  { value: "oromia", label: "Oromia" },
  { value: "amhara", label: "Amhara" },
  { value: "tigray", label: "Tigray" },
  { value: "sidama", label: "Sidama" },
];

const regionHotelMap = {
  "addis-ababa": [
    "Skyline Residence",
    "Garden Park Suites",
    "Golden Plaza Hotel",
    "Aurora Palace",
  ],
  oromia: [
    "Lakeview Inn",
    "The Gilded Birch",
    "Metro Garden Hotel",
    "Crown Plaza Retreat",
  ],
  amhara: [
    "Regal Heights",
    "Empire Suites",
    "Noble Crest Hotel",
    "Amber Orchid",
  ],
  tigray: ["Beachside Horizon", "City Center Loft", "Velvet Garden Inn"],
  sidama: ["Garden Park Suites", "Lakeview Inn", "Golden Plaza Hotel"],
};

const hotelCatalog = [
  {
    title: "Skyline Residence",
    location: "Near Meskel Square",
    description: "Luxury stay with airport pickup and breakfast included.",
    basePrice: 98,
    rating: "4.8 ★",
  },
  {
    title: "Garden Park Suites",
    location: "Bole district",
    description: "Executive suite with city transfer and pool access.",
    basePrice: 76,
    rating: "4.6 ★",
  },
  {
    title: "Lakeview Inn",
    location: "Around the lakefront",
    description: "Scenic boutique stay with local shuttle support.",
    basePrice: 64,
    rating: "4.5 ★",
  },
  {
    title: "Golden Plaza Hotel",
    location: "Downtown business hub",
    description: "Business-friendly stay with concierge rides.",
    basePrice: 82,
    rating: "4.7 ★",
  },
  {
    title: "Aurora Palace",
    location: "Central Addis",
    description: "Premium rooms and guided transfer service.",
    basePrice: 152,
    rating: "4.9 ★",
  },
  {
    title: "Crown Plaza Retreat",
    location: "South gate",
    description: "Comfortable resort stay with flexible shuttle plans.",
    basePrice: 92,
    rating: "4.7 ★",
  },
];

export default function SpecialUserPage({ onNavigateHome, onNavigateContact }) {
  const [formData, setFormData] = useState({
    name: "",
    hotel: "",
    pickup: "",
    vehicle: "Sedan",
    notes: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("ethiopia");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [submitted, setSubmitted] = useState(false);
  const [selectedRideByHotel, setSelectedRideByHotel] = useState({});
  const [rideDetailsByHotel, setRideDetailsByHotel] = useState({});
  const [bookingMessages, setBookingMessages] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const visibleHotels = hotelCatalog.filter((hotel) => {
    const query = searchTerm.toLowerCase();
    const matchesQuery =
      !query ||
      hotel.title.toLowerCase().includes(query) ||
      hotel.location.toLowerCase().includes(query);
    const matchesCountry = selectedCountry === "ethiopia";
    const matchesRegion =
      selectedRegion === "all" ||
      regionHotelMap[selectedRegion]?.includes(hotel.title);

    return matchesQuery && matchesCountry && matchesRegion;
  });

  const handleRideSelect = (hotelTitle, rideTitle) => {
    setSelectedRideByHotel((prev) => ({ ...prev, [hotelTitle]: rideTitle }));
  };

  const updateRideDetail = (hotelTitle, field, value) => {
    setRideDetailsByHotel((prev) => ({
      ...prev,
      [hotelTitle]: {
        ...(prev[hotelTitle] || {}),
        [field]: value,
      },
    }));
  };

  const getRideEstimate = (hotelTitle) => {
    const rideDetails = rideDetailsByHotel[hotelTitle] || {};
    const estimate = getRideEstimateFromLocation(
      hotelTitle,
      rideDetails.pickup || "",
    );

    const manualDistance = Number(rideDetails.distanceKm);
    const manualTravelTime = Number(rideDetails.travelTime);

    return {
      ...estimate,
      distanceKm: manualDistance || estimate.distanceKm,
      travelTime: manualTravelTime || estimate.travelTime,
      timeFare: (manualTravelTime || estimate.travelTime) * 2,
      distanceFare: (manualDistance || estimate.distanceKm) * 30,
      totalFare:
        120 +
        (manualTravelTime || estimate.travelTime) * 2 +
        (manualDistance || estimate.distanceKm) * 30,
    };
  };

  const handleHotelBundle = (hotel) => {
    const selectedRide = selectedRideByHotel[hotel.title] || "Airport pickup";
    const ridePrice =
      rideOptions.find((entry) => entry.title === selectedRide)?.price || "$18";
    setBookingMessages((prev) => ({
      ...prev,
      [hotel.title]: `${hotel.title} booked with ${selectedRide} for ${ridePrice} extra.`,
    }));
  };

  const formatPrice = (value) => `$${value}`;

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
        <h2>Hotels with instant ride bundles</h2>
        <p>
          Search any hotel name or district and AloHub will suggest the best
          matching stays immediately. Each option shows the extra ride cost so
          your booking feels complete from the start.
        </p>
        <div className="location-filter-row">
          <label className="hotel-search-label">
            <span>Country</span>
            <select
              className="location-filter-select"
              value={selectedCountry}
              onChange={(event) => setSelectedCountry(event.target.value)}
            >
              {countryOptions.map((country) => (
                <option key={country.value} value={country.value}>
                  {country.label}
                </option>
              ))}
            </select>
          </label>
          <label className="hotel-search-label">
            <span>Region</span>
            <select
              className="location-filter-select"
              value={selectedRegion}
              onChange={(event) => setSelectedRegion(event.target.value)}
            >
              {regionOptions.map((region) => (
                <option key={region.value} value={region.value}>
                  {region.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="hotel-search-label">
          <span>Search hotels</span>
          <input
            className="hotel-search-input"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Try Skyline Residence or Bole"
          />
        </label>
        {searchTerm ? (
          <div className="search-suggestions">
            {visibleHotels.length === 0 ? (
              <div className="no-results">No hotels match that search yet.</div>
            ) : (
              visibleHotels.map((hotel) => (
                <button
                  key={hotel.title}
                  type="button"
                  className="suggestion-item"
                  onClick={() => setSearchTerm(hotel.title)}
                >
                  <strong>{hotel.title}</strong>
                  <span>{hotel.location}</span>
                </button>
              ))
            )}
          </div>
        ) : null}
        <div className="special-hotel-list">
          {(visibleHotels.length ? visibleHotels : hotelCatalog).map(
            (hotel) => {
              const selectedRide =
                selectedRideByHotel[hotel.title] || "Airport pickup";
              const rideOption =
                rideOptions.find((entry) => entry.title === selectedRide) ||
                rideOptions[0];
              const totalPrice =
                hotel.basePrice +
                Number.parseInt(rideOption.price.replace(/\D/g, ""), 10);

              return (
                <article key={hotel.title} className="special-hotel-card">
                  <div className="special-hotel-top">
                    <div>
                      <p className="hotel-type">{hotel.location}</p>
                      <h3>{hotel.title}</h3>
                      <p>{hotel.description}</p>
                    </div>
                    <div className="special-hotel-price">
                      <strong>{formatPrice(hotel.basePrice)}/night</strong>
                      <span>+ ride bundle</span>
                    </div>
                  </div>
                  <div className="special-hotel-actions">
                    <label className="ride-select-label">
                      <span>Ride service</span>
                      <select
                        className="ride-select"
                        value={selectedRide}
                        onChange={(event) =>
                          handleRideSelect(hotel.title, event.target.value)
                        }
                      >
                        {rideOptions.map((ride) => (
                          <option key={ride.title} value={ride.title}>
                            {ride.title} · {ride.price}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="ride-select-label">
                      <span>Pickup location</span>
                      <input
                        className="ride-select"
                        value={rideDetailsByHotel[hotel.title]?.pickup || ""}
                        onChange={(event) =>
                          updateRideDetail(
                            hotel.title,
                            "pickup",
                            event.target.value,
                          )
                        }
                        placeholder="Airport, station, or hotel gate"
                      />
                    </label>
                    <div className="ride-calc-grid">
                      <label className="ride-input-inline">
                        <span>Travel time (min)</span>
                        <input
                          type="number"
                          min="0"
                          value={
                            rideDetailsByHotel[hotel.title]?.travelTime || ""
                          }
                          onChange={(event) =>
                            updateRideDetail(
                              hotel.title,
                              "travelTime",
                              event.target.value,
                            )
                          }
                        />
                      </label>
                      <label className="ride-input-inline">
                        <span>Distance (km)</span>
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={
                            rideDetailsByHotel[hotel.title]?.distanceKm || ""
                          }
                          onChange={(event) =>
                            updateRideDetail(
                              hotel.title,
                              "distanceKm",
                              event.target.value,
                            )
                          }
                        />
                      </label>
                    </div>
                    <div className="ride-bundle">
                      <span>{rideOption.title}</span>
                      <strong>Total {formatPrice(totalPrice)}/night</strong>
                    </div>
                    <div className="ride-price-summary">
                      <span>Base fare: 120 birr</span>
                      <span>
                        Travel time: {getRideEstimate(hotel.title).timeFare}{" "}
                        birr
                      </span>
                      <span>
                        Distance: {getRideEstimate(hotel.title).distanceFare}{" "}
                        birr
                      </span>
                      <strong>
                        Estimated ride price:{" "}
                        {getRideEstimate(hotel.title).totalFare} birr
                      </strong>
                      <small>
                        Room package: {formatPrice(hotel.basePrice)}/night
                      </small>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="hotel-card-button"
                    onClick={() => handleHotelBundle(hotel)}
                  >
                    Order ride bundle
                  </button>
                  {bookingMessages[hotel.title] ? (
                    <div className="success-message">
                      {bookingMessages[hotel.title]}
                    </div>
                  ) : null}
                </article>
              );
            },
          )}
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
