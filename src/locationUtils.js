const pickupProfiles = {
  airport: { lat: 8.9806, lng: 38.7985 },
  station: { lat: 9.0056, lng: 38.7614 },
  bus: { lat: 9.0056, lng: 38.7614 },
  terminal: { lat: 9.0056, lng: 38.7614 },
  city: { lat: 9.0322, lng: 38.7479 },
  downtown: { lat: 9.0322, lng: 38.7479 },
  center: { lat: 9.0322, lng: 38.7479 },
  hotel: { lat: 9.0339, lng: 38.7577 },
  gate: { lat: 9.0339, lng: 38.7577 },
  default: { lat: 9.0322, lng: 38.7479 },
};

const hotelProfiles = {
  "skyline residence": { lat: 9.0304, lng: 38.7578 },
  "garden park suites": { lat: 9.0185, lng: 38.7874 },
  "lakeview inn": { lat: 9.0188, lng: 38.7437 },
  "golden plaza hotel": { lat: 9.0327, lng: 38.7522 },
  "beachside horizon": { lat: 8.9986, lng: 38.8065 },
  "city center loft": { lat: 9.0335, lng: 38.7546 },
  "regal heights": { lat: 9.0409, lng: 38.7619 },
  "harborview suites": { lat: 9.0102, lng: 38.7445 },
  "the gilded birch": { lat: 9.0253, lng: 38.7496 },
  "metro garden hotel": { lat: 9.0341, lng: 38.7608 },
  "aurora palace": { lat: 9.0344, lng: 38.7632 },
  "velvet garden inn": { lat: 9.0369, lng: 38.7544 },
  "crown plaza retreat": { lat: 9.0265, lng: 38.7328 },
  "empire suites": { lat: 9.0392, lng: 38.7591 },
  "willow charm house": { lat: 9.0215, lng: 38.7364 },
  "regency towers": { lat: 9.0277, lng: 38.7563 },
  "sunset bay escape": { lat: 8.9964, lng: 38.8013 },
  "noble crest hotel": { lat: 9.0427, lng: 38.7531 },
  "amber orchid": { lat: 9.0303, lng: 38.7438 },
  "palace view hotel": { lat: 9.0284, lng: 38.7483 },
  "pearl avenue suites": { lat: 9.0337, lng: 38.7487 },
};

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function getPickupCoordinates(pickupLocation = "") {
  const normalized = pickupLocation.toLowerCase();

  if (normalized.includes("airport") || normalized.includes("terminal")) {
    return pickupProfiles.airport;
  }

  if (normalized.includes("station") || normalized.includes("bus")) {
    return pickupProfiles.station;
  }

  if (normalized.includes("hotel") || normalized.includes("gate")) {
    return pickupProfiles.hotel;
  }

  if (
    normalized.includes("city") ||
    normalized.includes("downtown") ||
    normalized.includes("center")
  ) {
    return pickupProfiles.city;
  }

  return pickupProfiles.default;
}

function getHotelCoordinates(hotelTitle) {
  const normalized = hotelTitle.toLowerCase();

  for (const [name, coords] of Object.entries(hotelProfiles)) {
    if (normalized.includes(name)) {
      return coords;
    }
  }

  return hotelProfiles["skyline residence"];
}

function calculateDistanceKm(from, to) {
  const earthRadiusKm = 6371;
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);
  const lat1 = toRadians(from.lat);
  const lat2 = toRadians(to.lat);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * c;
}

export function getRideEstimateFromLocation(hotelTitle, pickupLocation = "") {
  const pickupCoords = getPickupCoordinates(pickupLocation);
  const hotelCoords = getHotelCoordinates(hotelTitle);
  const distanceKm = Number(
    calculateDistanceKm(pickupCoords, hotelCoords).toFixed(1),
  );
  const travelTime = Math.max(10, Math.round(distanceKm / 2));

  return {
    pickupLocation: pickupLocation.trim(),
    distanceKm,
    travelTime,
    baseFare: 120,
    timeFare: travelTime * 2,
    distanceFare: distanceKm * 30,
    totalFare: 120 + travelTime * 2 + distanceKm * 30,
  };
}
