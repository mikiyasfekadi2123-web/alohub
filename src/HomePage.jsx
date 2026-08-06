import React, { useState } from "react";
import { getRideEstimateFromLocation } from "./locationUtils";

const features = [
  {
    title: "Unified Hotel Search",
    description:
      "Filter accommodations by location, price, rating, and amenities in one place.",
  },
  {
    title: "Instant Booking",
    description:
      "Choose dates, rooms, and confirm reservations without redirects.",
  },
  {
    title: "Owner Portal",
    description:
      "Manage properties, availability, rates, and commission reports.",
  },
  {
    title: "Interactive Map View",
    description:
      "Browse listings visually on a map near landmarks and neighborhoods.",
  },
];

const roomCategories = [
  {
    label: "Couple",
    description: "King bed, private bath, breakfast included",
    price: "$120/night",
  },
  {
    label: "Family",
    description: "Two beds, extra space, and family-friendly amenities",
    price: "$150/night",
  },
  {
    label: "Single",
    description: "Comfortable room for one with fast Wi-Fi",
    price: "$80/night",
  },
  {
    label: "Suite",
    description: "Spacious suite with lounge and premium service",
    price: "$210/night",
  },
];

const ridePackages = [
  {
    title: "No ride",
    description: "No transport add-on",
    price: "$0",
    priceValue: 0,
  },
  {
    title: "Airport pickup",
    description: "Hotel-arranged airport pickup",
    price: "+$18",
    priceValue: 18,
  },
  {
    title: "City transfer",
    description: "Comfortable ride to city landmarks",
    price: "+$25",
    priceValue: 25,
  },
  {
    title: "Hotel shuttle",
    description: "Shared shuttle across partner routes",
    price: "+$14",
    priceValue: 14,
  },
];

const hotels = [
  {
    type: "Luxury hotel",
    title: "Skyline Residence",
    description: "Near Meskel Square · Free Wi-Fi · Breakfast included",
    rating: "4.8 ★",
    price: "$98/night",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City resort",
    title: "Garden Park Suites",
    description: "Pool access · Parking · 24/7 support",
    rating: "4.5 ★",
    price: "$76/night",
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e5edc3b58d?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Boutique stay",
    title: "Lakeview Inn",
    description: "Breakfast included · Scenic views · High-speed internet",
    rating: "4.6 ★",
    price: "$64/night",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City hotel",
    title: "Golden Plaza Hotel",
    description: "Business friendly · Business center · Room service",
    rating: "4.7 ★",
    price: "$82/night",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Resort",
    title: "Beachside Horizon",
    description: "Ocean views · Spa access · Outdoor pool",
    rating: "4.9 ★",
    price: "$130/night",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Apartment",
    title: "City Center Loft",
    description: "Modern studio · Close to restaurants · Fast Wi-Fi",
    rating: "4.4 ★",
    price: "$70/night",
    image:
      "https://images.unsplash.com/photo-1549187774-b4e9f7d05e70?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Luxury hotel",
    title: "Regal Heights",
    description: "Rooftop bar · Concierge · Fine dining",
    rating: "4.9 ★",
    price: "$145/night",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Suites",
    title: "Harborview Suites",
    description: "Lakefront suites · Executive lounge · Gym",
    rating: "4.6 ★",
    price: "$112/night",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Boutique stay",
    title: "The Gilded Birch",
    description: "Art-inspired rooms · Local café · Quiet street",
    rating: "4.5 ★",
    price: "$88/night",
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e5edc3b58d?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City resort",
    title: "Metro Garden Hotel",
    description: "Central location · Rooftop pool · Shuttle service",
    rating: "4.7 ★",
    price: "$94/night",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Luxury hotel",
    title: "Aurora Palace",
    description: "Premium suites · Spa treatments · Event space",
    rating: "4.8 ★",
    price: "$152/night",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Boutique stay",
    title: "Velvet Garden Inn",
    description: "Charming design · Afternoon tea · Quiet lounge",
    rating: "4.3 ★",
    price: "$69/night",
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e5edc3b58d?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City resort",
    title: "Crown Plaza Retreat",
    description: "Fitness center · Business rooms · Free breakfast",
    rating: "4.6 ★",
    price: "$92/night",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Luxury hotel",
    title: "Empire Suites",
    description: "Executive floor · Fine wines · City skyline views",
    rating: "4.8 ★",
    price: "$138/night",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Boutique stay",
    title: "Willow Charm House",
    description: "Personalized service · Garden terrace · Cozy rooms",
    rating: "4.4 ★",
    price: "$71/night",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City hotel",
    title: "Regency Towers",
    description: "Modern amenities · Conference rooms · Free Wi-Fi",
    rating: "4.7 ★",
    price: "$99/night",
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e5edc3b58d?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Resort",
    title: "Sunset Bay Escape",
    description: "Beachfront location · Water sports · Pool bar",
    rating: "4.8 ★",
    price: "$124/night",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Luxury hotel",
    title: "Noble Crest Hotel",
    description: "Private balconies · Michelin dining · Concierge",
    rating: "4.9 ★",
    price: "$165/night",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Boutique stay",
    title: "Amber Orchid",
    description: "Stylish lofts · Signature cocktails · City access",
    rating: "4.6 ★",
    price: "$81/night",
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e5edc3b58d?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City resort",
    title: "Palace View Hotel",
    description: "Bridge views · Spa treatments · Luxury suites",
    rating: "4.7 ★",
    price: "$108/night",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City hotel",
    title: "Pearl Avenue Suites",
    description: "Central location · City tours · Free parking",
    rating: "4.5 ★",
    price: "$88/night",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
];

const countryOptions = [{ value: "ethiopia", label: "Ethiopia" }];

const regionOptions = [
  { value: "all", label: "All regions" },
  { value: "addis-ababa", label: "Addis Ababa" },
  { value: "afar", label: "Afar" },
  { value: "amhara", label: "Amhara" },
  { value: "benishangul", label: "Benishangul-Gumuz" },
  { value: "dire-dawa", label: "Dire Dawa" },
  { value: "gambela", label: "Gambela" },
  { value: "harari", label: "Harari" },
  { value: "oromia", label: "Oromia" },
  { value: "somali", label: "Somali" },
  { value: "south", label: "South Ethiopia" },
  { value: "tigray", label: "Tigray" },
  { value: "sidama", label: "Sidama" },
];

const regionHotelMap = {
  "addis-ababa": [
    "Skyline Residence",
    "Garden Park Suites",
    "Golden Plaza Hotel",
    "Aurora Palace",
    "Regency Towers",
    "Pearl Avenue Suites",
  ],
  afar: ["Sunset Bay Escape", "Beachside Horizon", "Noble Crest Hotel"],
  amhara: [
    "Regal Heights",
    "Empire Suites",
    "Noble Crest Hotel",
    "Amber Orchid",
    "Sunset Bay Escape",
  ],
  benishangul: ["City Center Loft", "Willow Charm House", "Velvet Garden Inn"],
  "dire-dawa": [
    "Golden Plaza Hotel",
    "Metro Garden Hotel",
    "Pearl Avenue Suites",
  ],
  gambela: ["Lakeview Inn", "Garden Park Suites", "Crown Plaza Retreat"],
  harari: ["Aurora Palace", "Regency Towers", "Palace View Hotel"],
  oromia: [
    "Lakeview Inn",
    "The Gilded Birch",
    "Metro Garden Hotel",
    "Crown Plaza Retreat",
    "Willow Charm House",
    "Harborview Suites",
  ],
  somali: ["Palace View Hotel", "Harborview Suites", "Crown Plaza Retreat"],
  south: ["The Gilded Birch", "Amber Orchid", "Skyline Residence"],
  tigray: [
    "Beachside Horizon",
    "City Center Loft",
    "Velvet Garden Inn",
    "Palace View Hotel",
  ],
  sidama: ["Garden Park Suites", "Lakeview Inn", "Golden Plaza Hotel"],
};

const regionSpotlights = {
  all: {
    title: "Explore Ethiopia’s best hotel regions",
    description:
      "Choose a region to discover travel-ready hotels near business hubs, heritage towns, and scenic destinations.",
    highlights: ["Business districts", "Historic towns", "Scenic retreats"],
  },
  "addis-ababa": {
    title: "Addis Ababa stays",
    description:
      "Ideal for business travel, city tours, and fast access to airports, embassies, and conference areas.",
    highlights: ["Airport access", "Business hotels", "City nightlife"],
  },
  oromia: {
    title: "Oromia destinations",
    description:
      "Great for travelers seeking a mix of culture, green landscapes, and comfortable city stays.",
    highlights: ["Cultural routes", "Green escapes", "Family stays"],
  },
  amhara: {
    title: "Amhara hospitality",
    description:
      "Perfect for heritage travelers who want scenic stays and relaxed, high-value hotel options.",
    highlights: ["Heritage sites", "Lake views", "Relaxing stays"],
  },
  tigray: {
    title: "Tigray travel picks",
    description:
      "A strong choice for visitors looking for calm, modern hotels with easy regional access.",
    highlights: ["Modern stays", "Regional access", "Quiet retreats"],
  },
  sidama: {
    title: "Sidama retreats",
    description:
      "Discover boutique and scenic lodging options in a peaceful, nature-rich destination.",
    highlights: ["Nature views", "Boutique hotels", "Calm getaways"],
  },
  afar: {
    title: "Afar adventure stays",
    description:
      "A strong fit for travelers heading to remote regions and scenic desert routes.",
    highlights: ["Desert routes", "Scenic lodges", "Roadside comfort"],
  },
  benishangul: {
    title: "Benishangul-Gumuz stays",
    description:
      "Great for visitors looking for practical, comfortable stays in a growing regional hub.",
    highlights: ["Regional access", "Modern comfort", "Local hospitality"],
  },
  "dire-dawa": {
    title: "Dire Dawa city stays",
    description:
      "Ideal for travelers wanting busy-city convenience, easy transport, and dependable hotels.",
    highlights: ["Urban access", "Business-ready", "Easy transfers"],
  },
  gambela: {
    title: "Gambela river stays",
    description:
      "Perfect for nature-focused travel and practical stops near transit routes.",
    highlights: ["River access", "Nature stays", "Flexible transfers"],
  },
  harari: {
    title: "Harari hospitality",
    description:
      "A welcoming destination for travelers who want local culture and comfortable city hotels.",
    highlights: ["Local culture", "City hotels", "Short stays"],
  },
  somali: {
    title: "Somali region stays",
    description:
      "Choose well-positioned hotels for regional travel and long-distance journeys.",
    highlights: ["Route stops", "Large rooms", "Reliable stays"],
  },
  south: {
    title: "South Ethiopia retreats",
    description:
      "A scenic option for travelers who want modern hotel comfort and regional access.",
    highlights: ["Scenic routes", "Comfortable stays", "Local guides"],
  },
};

const discountText =
  "Book on AloHub and get 2% cash back or an online discount on every reservation.";

const hotelsWithRooms = hotels.map((hotel) => ({
  ...hotel,
  rooms: roomCategories,
}));

export default function HomePage({
  onNavigateAbout,
  onNavigateContact,
  onNavigateSpecial,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("ethiopia");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedRooms, setSelectedRooms] = useState({});
  const [selectedRides, setSelectedRides] = useState({});
  const [rideDetailsByHotel, setRideDetailsByHotel] = useState({});
  const [registrationForm, setRegistrationForm] = useState({
    name: "",
    email: "",
    phone: "",
    nationalId: "",
    dob: "",
    country: "",
  });
  const [registrationSubmitted, setRegistrationSubmitted] = useState(false);
  const [reservationMessages, setReservationMessages] = useState({});

  const filteredHotels = hotelsWithRooms.filter((hotel) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      hotel.title.toLowerCase().includes(query) ||
      hotel.description.toLowerCase().includes(query);
    const matchesCountry = selectedCountry === "ethiopia";
    const matchesRegion =
      selectedRegion === "all" ||
      regionHotelMap[selectedRegion]?.includes(hotel.title);

    return matchesQuery && matchesCountry && matchesRegion;
  });

  const currentRegionSpotlight =
    regionSpotlights[selectedRegion] || regionSpotlights.all;

  const handleRegistrationSubmit = (event) => {
    event.preventDefault();
    setRegistrationSubmitted(true);
  };

  const handleRegistrationChange = (field, value) => {
    setRegistrationForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const parseRoomPrice = (priceLabel) =>
    Number.parseInt(priceLabel.replace(/\D/g, ""), 10) || 0;

  const getSelectedRoomPrice = (hotel) => {
    const selectedRoom = selectedRooms[hotel.title];
    const room = hotel.rooms.find((entry) => entry.label === selectedRoom);
    return room ? parseRoomPrice(room.price) : 0;
  };

  const getSelectedRidePrice = (hotelTitle) => {
    const selectedRide = selectedRides[hotelTitle];
    const ride = ridePackages.find((entry) => entry.title === selectedRide);
    return ride ? ride.priceValue : 0;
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

  const getTotalPrice = (hotel) =>
    getSelectedRoomPrice(hotel) + getSelectedRidePrice(hotel.title);

  const handleReserveStay = (hotelTitle, hotel) => {
    const selectedRoom = selectedRooms[hotelTitle];
    const selectedRide = selectedRides[hotelTitle] || "No ride";
    if (!selectedRoom) {
      setReservationMessages((prev) => ({
        ...prev,
        [hotelTitle]: `Choose a room type for ${hotel.title} before reserving.`,
      }));
      return;
    }

    setReservationMessages((prev) => ({
      ...prev,
      [hotelTitle]: `${hotel.title} reserved with ${selectedRide} for $${getTotalPrice(hotel)}/night.`,
    }));
    onNavigateSpecial();
  };

  return (
    <main className="homepage">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">AloHub</p>
          <h1>Discover hotel stays with one search, one checkout.</h1>
          <p className="hero-text">
            Compare hotels, view rooms, and book instantly from a centralized
            platform designed for travelers and hotel owners.
          </p>
          <div className="discount-banner">{discountText}</div>
          <div className="hero-actions">
            <a className="button primary" href="#search">
              Search hotels
            </a>
            <button
              type="button"
              className="button secondary"
              onClick={onNavigateSpecial}
            >
              Special traveler ride
            </button>
            <button
              type="button"
              className="button secondary"
              onClick={onNavigateContact}
            >
              Contact us
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <span>Featured city</span>
            <h2>Addis Ababa</h2>
            <p>102 hotels · from $45/night · 4.6★ average rating</p>
          </div>
        </div>
      </section>

      <section className="search-panel" id="search">
        <div className="search-panel-inner">
          <h2>Find the right stay</h2>
          <p>Select your destination, dates, and preferred price range.</p>
          <form className="search-form">
            <label>
              Location
              <input type="text" placeholder="City, landmark, or hotel" />
            </label>
            <label>
              Check-in
              <input type="date" />
            </label>
            <label>
              Check-out
              <input type="date" />
            </label>
            <label>
              Price range
              <input type="text" placeholder="e.g. $30 - $120" />
            </label>
            <button type="submit">Search listings</button>
          </form>
        </div>
      </section>

      <section className="registration-panel" id="register">
        <div className="search-panel-inner">
          <h2>Customer registration</h2>
          <p>
            Register once to book faster, save your details, and access your
            booking history.
          </p>
          <form className="search-form" onSubmit={handleRegistrationSubmit}>
            <label>
              Full name
              <input
                type="text"
                value={registrationForm.name}
                onChange={(event) =>
                  handleRegistrationChange("name", event.target.value)
                }
                placeholder="Your full name"
              />
            </label>
            <label>
              Email address
              <input
                type="email"
                value={registrationForm.email}
                onChange={(event) =>
                  handleRegistrationChange("email", event.target.value)
                }
                placeholder="you@example.com"
              />
            </label>
            <label>
              Phone number
              <input
                type="tel"
                value={registrationForm.phone}
                onChange={(event) =>
                  handleRegistrationChange("phone", event.target.value)
                }
                placeholder="+251 9XX XXX XXX"
              />
            </label>
            <label>
              National ID
              <input
                type="text"
                value={registrationForm.nationalId}
                onChange={(event) =>
                  handleRegistrationChange("nationalId", event.target.value)
                }
                placeholder="ID number"
              />
            </label>
            <label>
              Date of birth
              <input
                type="date"
                value={registrationForm.dob}
                onChange={(event) =>
                  handleRegistrationChange("dob", event.target.value)
                }
              />
            </label>
            <label>
              Country
              <input
                type="text"
                value={registrationForm.country}
                onChange={(event) =>
                  handleRegistrationChange("country", event.target.value)
                }
                placeholder="Country"
              />
            </label>
            <button type="submit">Create account</button>
            {registrationSubmitted && (
              <div className="success-message">
                Registration saved. You can now book a stay faster with AloHub.
              </div>
            )}
          </form>
        </div>
      </section>

      <section className="listings-section">
        <div className="listings-header">
          <div>
            <p className="eyebrow">Featured stays</p>
            <h2>Top hotel picks near popular landmarks</h2>
            <p className="section-text">
              Browse instant booking options with verified reviews, room types,
              and flexible pricing.
            </p>
          </div>
          <div className="listings-meta">
            <span>4.7★ average guest rating</span>
            <span>Free cancellation</span>
          </div>
        </div>
        <form
          className="hotel-search-row"
          onSubmit={(event) => event.preventDefault()}
        >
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
            <span>Search hotels by name</span>
            <input
              className="hotel-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Enter hotel name or keyword"
            />
          </label>
        </form>
        <section className="region-spotlight">
          <div>
            <p className="eyebrow">Region spotlight</p>
            <h3>{currentRegionSpotlight.title}</h3>
            <p>{currentRegionSpotlight.description}</p>
          </div>
          <div className="region-highlight-list">
            {currentRegionSpotlight.highlights.map((highlight) => (
              <span key={highlight} className="region-highlight-pill">
                {highlight}
              </span>
            ))}
          </div>
        </section>
        <div className="hotel-cards">
          {filteredHotels.length === 0 ? (
            <div className="no-results">No hotels match that name.</div>
          ) : (
            filteredHotels.map((hotel) => (
              <article key={hotel.title} className="hotel-card">
                <div
                  className="hotel-card-image"
                  style={{ backgroundImage: `url(${hotel.image})` }}
                >
                  <span>{hotel.type}</span>
                </div>
                <div className="hotel-card-body">
                  <p className="hotel-type">{hotel.type}</p>
                  <h3>{hotel.title}</h3>
                  <p>{hotel.description}</p>
                  <div className="hotel-room-categories">
                    {hotel.rooms.map((room) => {
                      const selectedRoom = selectedRooms[hotel.title];
                      const isSelected = selectedRoom === room.label;
                      return (
                        <button
                          key={room.label}
                          type="button"
                          className={`room-chip ${isSelected ? "selected" : ""}`}
                          onClick={() =>
                            setSelectedRooms((prev) => ({
                              ...prev,
                              [hotel.title]: room.label,
                            }))
                          }
                        >
                          {room.label}
                        </button>
                      );
                    })}
                  </div>
                  <label className="ride-select-label">
                    <span>Ride service</span>
                    <select
                      className="ride-select"
                      value={selectedRides[hotel.title] || "No ride"}
                      onChange={(event) =>
                        setSelectedRides((prev) => ({
                          ...prev,
                          [hotel.title]: event.target.value,
                        }))
                      }
                    >
                      {ridePackages.map((ride) => (
                        <option key={ride.title} value={ride.title}>
                          {ride.title} {ride.price}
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
                  <div className="ride-price-summary">
                    <span>Base fare: 120 birr</span>
                    <span>
                      Travel time: {getRideEstimate(hotel.title).timeFare} birr
                    </span>
                    <span>
                      Distance: {getRideEstimate(hotel.title).distanceFare} birr
                    </span>
                    <strong>
                      Estimated ride price:{" "}
                      {getRideEstimate(hotel.title).totalFare} birr
                    </strong>
                    <small>
                      Room service selected:{" "}
                      {selectedRooms[hotel.title] || "Choose a room"}
                    </small>
                  </div>
                  <div className="hotel-card-footer">
                    <span>{hotel.rating}</span>
                    {selectedRooms[hotel.title] ? (
                      <div className="hotel-price-block">
                        <span>
                          {
                            hotel.rooms.find(
                              (room) =>
                                room.label === selectedRooms[hotel.title],
                            )?.price
                          }
                        </span>
                        <span className="discount-note">
                          Ride add-on {selectedRides[hotel.title] || "No ride"}{" "}
                          · total ${getTotalPrice(hotel)}/night
                        </span>
                      </div>
                    ) : (
                      <span className="select-room-hint">
                        Select a category to see price
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="hotel-card-button"
                    onClick={() => handleReserveStay(hotel.title, hotel)}
                    disabled={!selectedRooms[hotel.title]}
                  >
                    Reserve stay with ride
                  </button>
                  {reservationMessages[hotel.title] ? (
                    <div className="success-message">
                      {reservationMessages[hotel.title]}
                    </div>
                  ) : null}
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="features-section">
        <h2>Built for travelers and hotel owners</h2>
        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
