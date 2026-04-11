// Vibe Atlas data source. In real production use, this could come from an API.
const PLACES = [
  {
    name: "Willow Serenity Park",
    mood: "peaceful",
    budget: "low",
    crowd: "avoid",
    rating: 4.9,
    distanceKm: 2.1,
    description: "Quiet lake views with tree-lined walking paths and sunrise spots.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Twilight Rooftop Lounge",
    mood: "fun",
    budget: "high",
    crowd: "normal",
    rating: 4.7,
    distanceKm: 5.8,
    description: "Music, skyline vibes, and craft drinks for an energetic evening.",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Echo Canyon Trail",
    mood: "adventure",
    budget: "low",
    crowd: "avoid",
    rating: 4.8,
    distanceKm: 12.4,
    description: "Rocky viewpoints and scenic climbs ideal for active explorers.",
    image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Vintage Tram District",
    mood: "nostalgic",
    budget: "medium",
    crowd: "normal",
    rating: 4.6,
    distanceKm: 4.2,
    description: "Historic streets, retro cafes, and timeless architecture.",
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Moonlit Garden Conservatory",
    mood: "romantic",
    budget: "medium",
    crowd: "avoid",
    rating: 4.9,
    distanceKm: 6.1,
    description: "Ambient lights, floral tunnels, and peaceful evening ambience.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Harbor Funfair",
    mood: "fun",
    budget: "medium",
    crowd: "normal",
    rating: 4.5,
    distanceKm: 7.9,
    description: "Games, snacks, and waterfront attractions for group energy.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "River Kayak Base",
    mood: "adventure",
    budget: "high",
    crowd: "normal",
    rating: 4.7,
    distanceKm: 10.3,
    description: "Guided paddling experiences through dramatic river bends.",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Lantern Tea House",
    mood: "peaceful",
    budget: "medium",
    crowd: "avoid",
    rating: 4.8,
    distanceKm: 3.6,
    description: "Slow-paced tea rituals in a calm, low-noise setting.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Old Town Vinyl Arcade",
    mood: "nostalgic",
    budget: "low",
    crowd: "normal",
    rating: 4.4,
    distanceKm: 6.8,
    description: "Retro records, classic arcades, and throwback décor.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80"
  }
];

const form = document.getElementById("trip-form");
const errorBox = document.getElementById("form-error");
const loadingElement = document.getElementById("loading");
const resultsElement = document.getElementById("results");
const noResultsElement = document.getElementById("no-results");
const tripSummaryElement = document.getElementById("trip-summary");
const routeElement = document.getElementById("route");
const cardsElement = document.getElementById("cards");
const mapFrame = document.getElementById("mapFrame");

/**
 * Validate form values before planning trip.
 */
function validateInputs(values) {
  if (!values.startLocation || !values.destination || !values.mood || !values.budget || !values.crowd) {
    return "Please fill all fields before generating a route.";
  }
  return "";
}

/**
 * Filter places by mood, budget, and crowd preference.
 */
function getMatchingPlaces({ mood, budget, crowd }) {
  return PLACES.filter((place) => {
    const moodMatch = place.mood === mood;
    const budgetMatch = place.budget === budget || budget === "high";
    const crowdMatch = crowd === "normal" ? true : place.crowd === "avoid";
    return moodMatch && budgetMatch && crowdMatch;
  });
}

/**
 * Sort by rating first then distance.
 */
function sortPlaces(places) {
  return [...places].sort((a, b) => {
    if (b.rating !== a.rating) {
      return b.rating - a.rating;
    }
    return a.distanceKm - b.distanceKm;
  });
}

/**
 * Build route string with up to top 3 recommendations.
 */
function buildRoute(startLocation, destination, places) {
  const stops = places.slice(0, 3).map((place) => place.name);
  return [startLocation, ...stops, destination].join(" → ");
}

/**
 * Render place recommendation cards.
 */
function renderCards(places) {
  cardsElement.innerHTML = "";

  places.slice(0, 3).forEach((place) => {
    const card = document.createElement("article");
    card.className = "place-card fade-in";
    card.innerHTML = `
      <img src="${place.image}" alt="${place.name}" loading="lazy" />
      <div class="place-card-content">
        <h4>${place.name}</h4>
        <div class="meta">⭐ ${place.rating.toFixed(1)} • ${place.distanceKm.toFixed(1)} km away</div>
        <p>${place.description}</p>
      </div>
    `;
    cardsElement.appendChild(card);
  });
}

/**
 * Update Google Maps iframe based on destination.
 */
function setMap(destination) {
  const encodedDestination = encodeURIComponent(destination);
  mapFrame.src = `https://maps.google.com/maps?q=${encodedDestination}&output=embed`;
}

/**
 * Handle trip planning flow with loading state.
 */
function handleTripPlan(event) {
  event.preventDefault();

  const formData = new FormData(form);
  const values = {
    startLocation: formData.get("startLocation").toString().trim(),
    destination: formData.get("destination").toString().trim(),
    mood: formData.get("mood").toString(),
    budget: formData.get("budget").toString(),
    crowd: formData.get("crowd").toString()
  };

  const validationMessage = validateInputs(values);
  if (validationMessage) {
    errorBox.textContent = validationMessage;
    errorBox.classList.remove("hidden");
    return;
  }

  errorBox.classList.add("hidden");
  resultsElement.classList.add("hidden");
  noResultsElement.classList.add("hidden");
  loadingElement.classList.remove("hidden");

  // Simulates smart route processing.
  setTimeout(() => {
    const matches = sortPlaces(getMatchingPlaces(values));

    loadingElement.classList.add("hidden");

    if (!matches.length) {
      noResultsElement.classList.remove("hidden");
      return;
    }

    const route = buildRoute(values.startLocation, values.destination, matches);

    tripSummaryElement.innerHTML = `
      <h3>Trip Summary</h3>
      <p><strong>From:</strong> ${values.startLocation}</p>
      <p><strong>To:</strong> ${values.destination}</p>
      <p><strong>Mood:</strong> ${values.mood} • <strong>Budget:</strong> ${values.budget} • <strong>Crowd:</strong> ${values.crowd}</p>
    `;

    routeElement.innerHTML = `
      <h3>Suggested Route</h3>
      <p>${route}</p>
    `;

    renderCards(matches);
    setMap(values.destination);
    resultsElement.classList.remove("hidden");
  }, 1200);
}

form.addEventListener("submit", handleTripPlan);