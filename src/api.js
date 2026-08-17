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
    basePrice: 98,
    location: "Near Meskel Square",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City resort",
    title: "Garden Park Suites",
    description: "Pool access · Parking · 24/7 support",
    rating: "4.5 ★",
    price: "$76/night",
    basePrice: 76,
    location: "Bole district",
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e5edc3b58d?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Boutique stay",
    title: "Lakeview Inn",
    description: "Breakfast included · Scenic views · High-speed internet",
    rating: "4.6 ★",
    price: "$64/night",
    basePrice: 64,
    location: "Around the lakefront",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City hotel",
    title: "Golden Plaza Hotel",
    description: "Business friendly · Business center · Room service",
    rating: "4.7 ★",
    price: "$82/night",
    basePrice: 82,
    location: "Downtown business hub",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Resort",
    title: "Beachside Horizon",
    description: "Ocean views · Spa access · Outdoor pool",
    rating: "4.9 ★",
    price: "$130/night",
    basePrice: 130,
    location: "Afar Region",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Apartment",
    title: "City Center Loft",
    description: "Modern studio · Close to restaurants · Fast Wi-Fi",
    rating: "4.4 ★",
    price: "$70/night",
    basePrice: 70,
    location: "Benishangul-Gumuz",
    image:
      "https://images.unsplash.com/photo-1549187774-b4e9f7d05e70?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Luxury hotel",
    title: "Regal Heights",
    description: "Rooftop bar · Concierge · Fine dining",
    rating: "4.9 ★",
    price: "$145/night",
    basePrice: 145,
    location: "Amhara Region",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Suites",
    title: "Harborview Suites",
    description: "Lakefront suites · Executive lounge · Gym",
    rating: "4.6 ★",
    price: "$112/night",
    basePrice: 112,
    location: "Oromia Region",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Boutique stay",
    title: "The Gilded Birch",
    description: "Art-inspired rooms · Local café · Quiet street",
    rating: "4.5 ★",
    price: "$88/night",
    basePrice: 88,
    location: "South Ethiopia",
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e5edc3b58d?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City resort",
    title: "Metro Garden Hotel",
    description: "Central location · Rooftop pool · Shuttle service",
    rating: "4.7 ★",
    price: "$94/night",
    basePrice: 94,
    location: "Dire Dawa",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Luxury hotel",
    title: "Aurora Palace",
    description: "Premium suites · Spa treatments · Event space",
    rating: "4.8 ★",
    price: "$152/night",
    basePrice: 152,
    location: "Central Addis",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Boutique stay",
    title: "Velvet Garden Inn",
    description: "Charming design · Afternoon tea · Quiet lounge",
    rating: "4.3 ★",
    price: "$69/night",
    basePrice: 69,
    location: "Tigray Region",
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e5edc3b58d?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "City resort",
    title: "Crown Plaza Retreat",
    description: "Fitness center · Business rooms · Free breakfast",
    rating: "4.6 ★",
    price: "$92/night",
    basePrice: 92,
    location: "Gambela Region",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Luxury hotel",
    title: "Empire Suites",
    description: "Executive floor · Fine wines · City skyline views",
    rating: "4.8 ★",
    price: "$138/night",
    basePrice: 138,
    location: "Amhara Region",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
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

const hotelsWithRooms = hotels.map((hotel) => ({
  ...hotel,
  rooms: roomCategories,
}));

const mockFetch = (data) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(data), 500);
  });

export const getHomePageData = () => {
  return mockFetch({
    features,
    ridePackages,
    hotels: hotelsWithRooms,
    countryOptions,
    regionOptions,
    regionHotelMap,
  });
};

export const getSpecialPageData = () => {
  return mockFetch({
    rideOptions,
    countryOptions,
    regionOptions: regionOptions.filter(
      (r) =>
        r.value === "all" ||
        r.value === "addis-ababa" ||
        r.value === "oromia" ||
        r.value === "amhara" ||
        r.value === "tigray" ||
        r.value === "sidama",
    ),
    regionHotelMap,
    hotelCatalog: hotels,
  });
};