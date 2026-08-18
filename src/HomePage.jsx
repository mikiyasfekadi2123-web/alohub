import React, { useState, useEffect } from "react";
import { getRideEstimateFromLocation } from "./locationUtils";
import { useNavigate } from "react-router-dom";
import { getHomePageData } from "./api";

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

export default function HomePage({ hotels: propHotels }) {
  // Receive hotels as a prop, rename to avoid conflict
  const navigate = useNavigate();
  const [pageData, setPageData] = useState({
    features: [],
    ridePackages: [],
    hotels: [],
    countryOptions: [],
    regionOptions: [],
    regionHotelMap: {},
  });
  const [loading, setLoading] = useState(true);

  const { features, countryOptions, regionOptions, regionHotelMap } = pageData;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("ethiopia");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedRooms, setSelectedRooms] = useState({});
  const [reservationMessages, setReservationMessages] = useState({});

  useEffect(() => {
    getHomePageData().then((data) => {
      setPageData(data);
      setLoading(false);
    });
  }, []);

  // Use propHotels for filtering
  const filteredHotels = propHotels.filter((hotel) => {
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

  const parseRoomPrice = (priceLabel) =>
    Number.parseInt(priceLabel.replace(/\D/g, ""), 10) || 0;

  const getSelectedRoomPrice = (hotel) => {
    const selectedRoom = selectedRooms[hotel.title];
    const room = hotel.rooms.find((entry) => entry.label === selectedRoom);
    return room ? parseRoomPrice(room.price) : 0;
  };

  const getTotalPrice = (hotel) => getSelectedRoomPrice(hotel);

  const handleReserveStay = (hotelTitle, hotel) => {
    const selectedRoom = selectedRooms[hotelTitle];
    if (!selectedRoom) {
      setReservationMessages((prev) => ({
        ...prev,
        [hotelTitle]: `Choose a room type for ${hotel.title} before reserving.`,
      }));
      return;
    }

    // Redirect to a payment page with hotel and room details
    navigate("/payment", {
      state: {
        hotel: hotel,
        room: selectedRoom,
        price: getTotalPrice(hotel),
      },
    });
  };

  if (loading) {
    return (
      <div className="homepage">
        <h2>Loading hotels...</h2>
      </div>
    );
  }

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
              onClick={() => navigate("/special")}
            >
              Special traveler ride
            </button>
            <button
              type="button"
              className="button secondary"
              onClick={() => navigate("/contact")}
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
                          Total ${getTotalPrice(hotel)}/night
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
                    Reserve Stay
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
