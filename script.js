// ============================================
// VIBE ATLAS - MAIN JAVASCRIPT
// ============================================

// DESTINATION DATA
const destinations = [
  // RELAX DESTINATIONS
  {
    id: 1,
    name: "Bali, Indonesia",
    location: "Asia",
    mood: "relax",
    description: "Pristine beaches, yoga retreats, and spa resorts. Perfect for unwinding and reconnecting with nature.",
    image: "🏝️",
    moods: ["relax", "nature"]
  },
  {
    id: 2,
    name: "Santorini, Greece",
    location: "Europe",
    mood: "relax",
    description: "White-washed buildings, sunset views, and Mediterranean charm. Ideal for romantic getaways.",
    image: "⛵",
    moods: ["relax", "romance"]
  },
  {
    id: 3,
    name: "Maldives",
    location: "Asia",
    mood: "relax",
    description: "Crystal clear waters, overwater bungalows, and ultimate luxury. Paradise on earth.",
    image: "🌊",
    moods: ["relax"]
  },
  {
    id: 4,
    name: "Kyoto, Japan",
    location: "Asia",
    mood: "relax",
    description: "Ancient temples, serene gardens, and peaceful streets. A spiritual journey.",
    image: "🏯",
    moods: ["relax", "nature"]
  },

  // ADVENTURE DESTINATIONS
  {
    id: 5,
    name: "Patagonia, Chile",
    location: "South America",
    mood: "adventure",
    description: "Dramatic mountain peaks, trekking trails, and raw wilderness. For the bold explorers.",
    image: "⛰️",
    moods: ["adventure", "nature"]
  },
  {
    id: 6,
    name: "Iceland",
    location: "Europe",
    mood: "adventure",
    description: "Waterfalls, glaciers, and volcanic landscapes. An otherworldly adventure awaits.",
    image: "🌋",
    moods: ["adventure", "nature"]
  },
  {
    id: 7,
    name: "Swiss Alps",
    location: "Europe",
    mood: "adventure",
    description: "Mountain hiking, skiing, and breathtaking Alpine scenery. Perfect for thrill-seekers.",
    image: "🪂",
    moods: ["adventure"]
  },
  {
    id: 8,
    name: "New Zealand",
    location: "Oceania",
    mood: "adventure",
    description: "Bungee jumping, skydiving, and extreme sports. Living on the edge.",
    image: "🎋",
    moods: ["adventure", "nature"]
  },

  // PARTY DESTINATIONS
  {
    id: 9,
    name: "Barcelona, Spain",
    location: "Europe",
    mood: "party",
    description: "Vibrant nightlife, beach clubs, and endless parties. Energy that never stops.",
    image: "🎉",
    moods: ["party"]
  },
  {
    id: 10,
    name: "Las Vegas, USA",
    location: "North America",
    mood: "party",
    description: "World-class clubs, casinos, and shows. The city that never sleeps.",
    image: "🎰",
    moods: ["party"]
  },
  {
    id: 11,
    name: "Bangkok, Thailand",
    location: "Asia",
    mood: "party",
    description: "Night markets, rooftop bars, and vibrant street life. Non-stop excitement.",
    image: "🏙️",
    moods: ["party"]
  },
  {
    id: 12,
    name: "Ibiza, Spain",
    location: "Europe",
    mood: "party",
    description: "Electric dance clubs, beach parties, and international DJ sets. Electronic music paradise.",
    image: "🎧",
    moods: ["party"]
  },

  // NATURE DESTINATIONS
  {
    id: 13,
    name: "Costa Rica",
    location: "Central America",
    mood: "nature",
    description: "Rainforests, wildlife, and eco-tourism. Biodiversity at its finest.",
    image: "🌿",
    moods: ["nature", "adventure"]
  },
  {
    id: 14,
    name: "Norway",
    location: "Europe",
    mood: "nature",
    description: "Northern lights, fjords, and pristine wilderness. Nature's majesty.",
    image: "🌌",
    moods: ["nature", "relax"]
  },
  {
    id: 15,
    name: "Canada Rockies",
    location: "North America",
    mood: "nature",
    description: "Turquoise lakes, pine forests, and majestic mountains. Pure natural beauty.",
    image: "🏔️",
    moods: ["nature", "adventure"]
  },
  {
    id: 16,
    name: "Kenya Safari",
    location: "Africa",
    mood: "nature",
    description: "Wildlife encounters, safari adventures, and untamed landscapes. African wilderness.",
    image: "🦁",
    moods: ["nature", "adventure"]
  }
];

const fakeData = {
  relax: [
    {
      name: "Bali Spa Retreat",
      distance: 120,
      rating: 4.9,
      budget: "luxury",
      crowd: "low",
      description: "Relaxation, spa treatments, and sunrise views by the ocean.",
      image: "https://picsum.photos/seed/relax1/320/180",
      lat: -8.4095,
      lng: 115.1889
    },
    {
      name: "Santorini Sunset Hotel",
      distance: 190,
      rating: 4.8,
      budget: "standard",
      crowd: "normal",
      description: "Charming island stay with iconic sunsets and seaside calm.",
      image: "https://picsum.photos/seed/relax2/320/180",
      lat: 36.3932,
      lng: 25.4615
    },
    {
      name: "Kyoto Garden Lodge",
      distance: 220,
      rating: 4.7,
      budget: "standard",
      crowd: "low",
      description: "Temple gardens, tea ceremonies, and serene cultural escapes.",
      image: "https://picsum.photos/seed/relax3/320/180",
      lat: 35.0116,
      lng: 135.7681
    }
  ],
  adventure: [
    {
      name: "Patagonia Trek Base",
      distance: 340,
      rating: 4.9,
      budget: "standard",
      crowd: "normal",
      description: "Trailhead to glaciers, mountains, and epic outdoor adventures.",
      image: "https://picsum.photos/seed/adventure1/320/180",
      lat: -50.9423,
      lng: -73.4068
    },
    {
      name: "Iceland Volcano Camp",
      distance: 280,
      rating: 4.8,
      budget: "luxury",
      crowd: "low",
      description: "Volcanic landscapes, waterfall hikes, and midnight sun quests.",
      image: "https://picsum.photos/seed/adventure2/320/180",
      lat: 64.9631,
      lng: -19.0208
    },
    {
      name: "Swiss Alps Adventure",
      distance: 310,
      rating: 4.7,
      budget: "standard",
      crowd: "normal",
      description: "Ski slopes, mountain routes and thrilling alpine experiences.",
      image: "https://picsum.photos/seed/adventure3/320/180",
      lat: 46.5197,
      lng: 8.0283
    }
  ],
  party: [
    {
      name: "Barcelona Nightlife",
      distance: 95,
      rating: 4.6,
      budget: "standard",
      crowd: "high",
      description: "Clubbing, rooftop parties, and vibrant night streets.",
      image: "https://picsum.photos/seed/party1/320/180",
      lat: 41.3851,
      lng: 2.1734
    },
    {
      name: "Las Vegas Show Suites",
      distance: 220,
      rating: 4.7,
      budget: "luxury",
      crowd: "high",
      description: "Casinos, live shows, and non-stop party energy.",
      image: "https://picsum.photos/seed/party2/320/180",
      lat: 36.1699,
      lng: -115.1398
    },
    {
      name: "Bangkok Rooftop Bars",
      distance: 180,
      rating: 4.5,
      budget: "economy",
      crowd: "normal",
      description: "Night markets, bars and neon-lit street life.",
      image: "https://picsum.photos/seed/party3/320/180",
      lat: 13.7563,
      lng: 100.5018
    }
  ],
  nature: [
    {
      name: "Costa Rica Eco Lodge",
      distance: 230,
      rating: 4.9,
      budget: "standard",
      crowd: "low",
      description: "Rainforest trails, wildlife tours, and ocean views.",
      image: "https://picsum.photos/seed/nature1/320/180",
      lat: 9.7489,
      lng: -83.7534
    },
    {
      name: "Norway Fjord Retreat",
      distance: 315,
      rating: 4.8,
      budget: "luxury",
      crowd: "low",
      description: "Fjords, northern lights, and peaceful nature escapes.",
      image: "https://picsum.photos/seed/nature2/320/180",
      lat: 60.4720,
      lng: 8.4689
    },
    {
      name: "Canada Rockies Cabin",
      distance: 275,
      rating: 4.7,
      budget: "standard",
      crowd: "normal",
      description: "Mountain lakes, hiking paths, and wilderness adventures.",
      image: "https://picsum.photos/seed/nature3/320/180",
      lat: 51.1784,
      lng: -115.5708
    }
  ]
};

// STATE MANAGEMENT
let currentPage = "landing";
let currentFilter = "all";

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", function () {
  initializePageNavigation();
  initializeButtons();
  initializeCards();
  initializeTripPlanner();
  handleMobileMenu();
});

// ============================================
// PAGE NAVIGATION
// ============================================

function initializePageNavigation() {
  const navLinks = document.querySelectorAll("[data-page]");
  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const page = this.getAttribute("data-page");
      navigateToPage(page);
    });
  });
}

function navigateToPage(page) {
  currentPage = page;

  // Hide all pages
  document.querySelectorAll(".page, #featuresSection, #landing").forEach(el => {
    el.style.display = "none";
  });

  // Update active nav link
  document.querySelectorAll("[data-page]").forEach(link => {
    link.classList.remove("active");
  });
  document.querySelector(`[data-page="${page}"]`).classList.add("active");

  // Show selected page
  if (page === "landing") {
    document.getElementById("landing").style.display = "flex";
    document.getElementById("featuresSection").style.display = "block";
  } else {
    const pageElement = document.getElementById(page);
    if (pageElement) {
      pageElement.style.display = "block";
      // Scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });

      // Initialize map if plan page
      if (page === "plan") {
        setTimeout(() => {
          if (typeof initializeMap === 'function') {
            initializeMap();
          }
        }, 100);
      }
    }
  }
}

// ============================================
// BUTTONS & ACTIONS
// ============================================

function initializeButtons() {
  // Explore Now Button
  const exploreNowBtn = document.getElementById("exploreNowBtn");
  if (exploreNowBtn) {
    exploreNowBtn.addEventListener("click", () => navigateToPage("explore"));
  }

  // Login Button
  const loginBtn = document.getElementById("loginBtn");
  if (loginBtn) {
    loginBtn.addEventListener("click", openAuthModal);
  }

  // Filter Buttons
  document.getElementById("filterAll")?.addEventListener("click", () => filterDestinations("all"));
  document.getElementById("filterRelax")?.addEventListener("click", () => filterDestinations("relax"));
  document.getElementById("filterAdventure")?.addEventListener("click", () => filterDestinations("adventure"));
  document.getElementById("filterParty")?.addEventListener("click", () => filterDestinations("party"));
  document.getElementById("filterNature")?.addEventListener("click", () => filterDestinations("nature"));
}

function filterDestinations(mood) {
  currentFilter = mood;

  // Update button styles
  document.querySelectorAll(".btn.btn-secondary").forEach(btn => {
    btn.style.background = "rgba(255, 255, 255, 0.1)";
    btn.style.color = "var(--text-primary)";
  });

  // Highlight active filter
  const activeBtn = Array.from(document.querySelectorAll(".btn.btn-secondary")).find(
    btn => btn.textContent.toLowerCase().includes(mood) || (mood === "all" && btn.textContent.includes("All"))
  );
  if (activeBtn) {
    activeBtn.style.background = "linear-gradient(135deg, var(--primary), var(--secondary))";
    activeBtn.style.color = "var(--dark-bg)";
  }

  renderCards();
}

// ============================================
// CARD RENDERING
// ============================================

function initializeCards() {
  renderCards();
}

function renderCards() {
  const cardGrid = document.getElementById("cardGrid");
  if (!cardGrid) return;

  cardGrid.innerHTML = "";

  const filteredDestinations = currentFilter === "all"
    ? destinations
    : destinations.filter(dest => dest.moods.includes(currentFilter));

  filteredDestinations.forEach((dest, index) => {
    const card = createDestinationCard(dest, index);
    cardGrid.appendChild(card);
  });

  // Animate cards on load
  setTimeout(() => {
    document.querySelectorAll(".destination-card").forEach((card, index) => {
      card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
    });
  }, 100);
}

function createDestinationCard(destination, index) {
  const card = document.createElement("div");
  card.className = "destination-card";
  card.innerHTML = `
    <div class="card-image-fallback">
      ${destination.image}
    </div>
    <div class="card-content">
      <div class="card-location">${destination.location}</div>
      <h4 class="card-title">${destination.name}</h4>
      <p class="card-description">${destination.description}</p>
      <div class="card-mood">
        ${destination.moods.map(mood => {
          const icons = {
            relax: "🧘",
            adventure: "🏔️",
            party: "🎉",
            nature: "🌿",
            romance: "💕"
          };
          return `<span class="mood-tag ${mood}">${icons[mood]} ${mood.charAt(0).toUpperCase() + mood.slice(1)}</span>`;
        }).join("")}
      </div>
      <button class="btn btn-primary btn-sm" style="width: 100%; margin-top: 1rem;">Learn More</button>
    </div>
  `;

  card.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn")) {
      showDestinationDetail(destination);
    }
  });

  return card;
}

function showDestinationDetail(destination) {
  const modal = document.createElement("div");
  modal.className = "modal active";
  modal.innerHTML = `
    <div class="modal-content">
      <button class="modal-close" onclick="this.closest('.modal').remove()">&times;</button>
      <div style="text-align: center; font-size: 4rem; margin-bottom: 1rem;">
        ${destination.image}
      </div>
      <h2 style="color: var(--primary);">${destination.name}</h2>
      <p style="color: var(--text-secondary); margin: 1rem 0;">📍 ${destination.location}</p>
      <p style="margin: 1.5rem 0; font-size: 1.1rem; line-height: 1.8;">
        ${destination.description}
      </p>
      <div style="margin: 2rem 0;">
        <h3 style="margin-bottom: 1rem;">Why visit?</h3>
        <ul style="color: var(--text-secondary); margin-left: 1.5rem; line-height: 1.8;">
          <li>Experience authentic local culture</li>
          <li>Create unforgettable memories</li>
          <li>Discover hidden gems</li>
          <li>Connect with fellow travelers</li>
        </ul>
      </div>
      <button class="btn btn-primary" style="width: 100%; margin-top: 1.5rem;" onclick="openTripPlanner('${destination.name}')">Plan My Trip →</button>
    </div>
  `;

  document.body.appendChild(modal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });
}

function openTripPlanner(destinationName = "") {
  document.querySelectorAll(".modal.active").forEach(m => m.remove());
  navigateToPage("plan");
  const destinationInput = document.getElementById("destination");
  if (destinationInput && destinationName) {
    destinationInput.value = destinationName;
  }
  const resultDiv = document.getElementById("result");
  if (resultDiv) {
    resultDiv.innerHTML = `
      <div class="map-spot">
        <h3>Interactive World Map</h3>
        <p>Use the map below to explore destinations and plan your route. Zoom in/out and click to navigate.</p>
      </div>
    `;
  }

  // Clear existing trip markers
  if (window.tripMarkers) {
    window.tripMarkers.forEach(marker => {
      if (window.mapInstance) {
        window.mapInstance.removeLayer(marker);
      }
    });
    window.tripMarkers = [];
  }

  window.scrollTo({ top: 0, behavior: "smooth" });

  // Initialize map after navigation
  setTimeout(() => {
    if (typeof initializeMap === 'function') {
      initializeMap();
    }
  }, 200);
}

// ============================================
// AUTH MODAL MANAGEMENT
// ============================================

function openAuthModal() {
  document.getElementById("authModal").classList.add("active");
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("signupForm").style.display = "none";
}

function closeModal() {
  document.getElementById("authModal").classList.remove("active");
}

function switchAuthForm() {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  if (loginForm.style.display === "none") {
    loginForm.style.display = "block";
    signupForm.style.display = "none";
  } else {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
  }
}

// Close modal on outside click
document.addEventListener("click", function (e) {
  const modal = document.getElementById("authModal");
  if (e.target === modal) {
    closeModal();
  }
});

// ============================================
// MOBILE MENU
// ============================================

function handleMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.querySelector(".nav-links");

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      if (navLinks.style.display === "flex") {
        navLinks.style.display = "none";
      } else {
        navLinks.style.display = "flex";
        navLinks.style.position = "absolute";
        navLinks.style.top = "70px";
        navLinks.style.left = "0";
        navLinks.style.right = "0";
        navLinks.style.flexDirection = "column";
        navLinks.style.background = "rgba(15, 23, 42, 0.95)";
        navLinks.style.backdropFilter = "blur(10px)";
        navLinks.style.borderBottom = "1px solid rgba(255, 255, 255, 0.08)";
        navLinks.style.padding = "1rem 0";
        navLinks.style.gap = "0";
        navLinks.style.zIndex = "999";
      }

      // Close menu on link click
      document.querySelectorAll("[data-page]").forEach(link => {
        link.addEventListener("click", () => {
          navLinks.style.display = "none";
        });
      });
    });
  }
}

// ============================================
// SMOOTH SCROLLING & POLISH
// ============================================

// Add keyboard navigation
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeModal();
    document.querySelectorAll(".modal.active").forEach(m => m.remove());
  }
});

// Lazy load animations
window.addEventListener("scroll", function () {
  document.querySelectorAll(".feature-card").forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      card.style.opacity = "1";
    }
  });
});



// =======================
// MAIN LOGIC
// =======================
function initializeTripPlanner() {
  const tripForm = document.getElementById("tripForm");
  if (!tripForm) return;

  tripForm.addEventListener("submit", handleTripSubmit);
}

function handleTripSubmit(e) {
  e.preventDefault();

  const start = document.getElementById("start").value;
  const destination = document.getElementById("destination").value;
  const mood = document.getElementById("mood").value;
  const budget = document.getElementById("budget").value;
  const crowd = document.getElementById("crowd").value;

  const resultDiv = document.getElementById("result");
  if (!resultDiv) return;

  // LOADING
  resultDiv.innerHTML = `
    <div class="loader"></div>
    <p style="margin-top: 1rem; text-align: center; color: var(--text-secondary);">🔍 Building your perfect trip...</p>
  `;

  setTimeout(() => {
    let places = fakeData[mood] || [];

    // =======================
    // FILTER LOGIC
    // =======================
    if (budget) {
      places = places.filter(p => p.budget === budget);
    }

    if (crowd === "avoid") {
      places = places.filter(p => p.crowd !== "high");
    }

    // SORT BY BEST (rating + distance)
    places.sort((a, b) => (b.rating - a.rating) || (a.distance - b.distance));

    if (places.length === 0) {
      resultDiv.innerHTML = `<p>No perfect spots found 😐 Try changing filters.</p>`;
      return;
    }

    // =======================
    // CREATE CARDS
    // =======================
    let cards = "";

    places.forEach(place => {
      cards += `
        <div class="card">
          <img src="${place.image}" alt="${place.name}">
          <h4>${place.name}</h4>
          <p>📍 ${place.distance} km away</p>
          <p>⭐ ${place.rating}</p>
          <p class="desc">${place.description}</p>
          <button class="btn btn-secondary btn-sm" onclick="showDetails(this)" data-name="${place.name}">
            View Details
          </button>
        </div>
      `;
    });

    // =======================
    // SMART ROUTE (FAKE BUT COOL)
    // =======================
    const stops = places.slice(0, 2).map(p => p.name).join(" → ");

    // =======================
    // FINAL UI
    // =======================
    resultDiv.innerHTML = `
      <div class="trip-summary">
        <h3>✨ Your Smart Trip Plan</h3>
        <p><b>From:</b> ${start || "Your starting location"}</p>
        <p><b>To:</b> ${destination || "Your destination"}</p>
        <p><b>Mood:</b> ${mood || "Any mood"}</p>
        <p><b>🛣 Suggested Route:</b> ${start || "Start"} → ${stops} → ${destination || "Destination"}</p>
      </div>

      <div class="card-container">
        ${cards}
      </div>
    `;

    // Add markers to map for recommended places
    addTripMarkers(places.slice(0, 3)); // Show top 3 recommendations on map
  }, 1200);
}

// =======================
// ADD TRIP MARKERS TO MAP
// =======================
function addTripMarkers(places) {
  // Clear existing markers
  if (window.tripMarkers) {
    window.tripMarkers.forEach(marker => window.mapInstance.removeLayer(marker));
  }
  window.tripMarkers = [];

  // Add markers for each place
  places.forEach((place, index) => {
    if (place.lat && place.lng && window.mapInstance) {
      const marker = L.marker([place.lat, place.lng])
        .addTo(window.mapInstance)
        .bindPopup(`
          <div style="text-align: center; font-family: 'Inter', sans-serif;">
            <h4 style="margin: 0 0 8px 0; color: #1e293b;">${place.name}</h4>
            <p style="margin: 4px 0; color: #64748b;">⭐ ${place.rating} • 📍 ${place.distance}km</p>
            <p style="margin: 4px 0; font-size: 14px; color: #475569;">${place.description}</p>
            <button onclick="showDetailsFromMap('${place.name}')" style="background: #3b82f6; color: white; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 12px;">View Details</button>
          </div>
        `);

      window.tripMarkers.push(marker);

      // Fit map to show all markers
      if (index === 0) {
        window.mapInstance.setView([place.lat, place.lng], 6);
      }
    }
  });

  // Fit bounds to show all markers if multiple
  if (places.length > 1 && window.tripMarkers.length > 1) {
    const group = new L.featureGroup(window.tripMarkers);
    window.mapInstance.fitBounds(group.getBounds().pad(0.1));
  }
}

// =======================
// SHOW DETAILS FROM MAP POPUP
// =======================
function showDetailsFromMap(placeName) {
  // Find the place in fakeData
  let foundPlace = null;
  Object.values(fakeData).forEach(moodPlaces => {
    const place = moodPlaces.find(p => p.name === placeName);
    if (place) foundPlace = place;
  });

  if (foundPlace) {
    // Create a temporary button element to reuse showDetails logic
    const tempButton = {
      dataset: { name: foundPlace.name },
      closest: () => ({ querySelector: () => null })
    };

    // Mock the place data structure expected by showDetails
    const mockPlace = {
      name: foundPlace.name,
      description: foundPlace.description,
      image: foundPlace.image,
      rating: foundPlace.rating,
      distance: foundPlace.distance,
      budget: foundPlace.budget
    };

    showDetails(tempButton, mockPlace);
  }
}

// =======================
// DETAILS BUTTON
// =======================
function calculateScore(place) {
  return (place.rating * 2) - place.distance;
}
function showDetails(btn) {
  const placeName = btn.getAttribute("data-name");
  alert(`📍 ${placeName}\n\nMore features like hotels, transport & reviews coming soon 🚀`);
}
