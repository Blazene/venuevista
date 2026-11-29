import images from "./venue-images.json";

type ImageMap = Record<string, { src: string }[]>;

const pics = (id: string) =>
  ((images as ImageMap)[id] ?? []).map(
    (i) => i.src + "?w=1800&q=80&auto=format&fit=crop"
  );

export const venueSeed = [
  {
    id: "jagmandir-haveli",
    name: "Jagmandir Haveli",
    city: "Udaipur",
    area: "Lake Pichola",
    tagline: "A royal courtyard above the water",
    description:
      "A restored heritage haveli with carved arches, a lakeview courtyard and a grand hall lit by chandeliers. Made for multi-day wedding celebrations.",
    eventTypes: ["wedding", "banquet"],
    capacityMin: 150,
    capacityMax: 800,
    pricePerDay: 450000,
    amenities: ["Lake view", "Bridal suites", "In-house catering", "Valet parking", "Decor studio"],
    featured: true,
  },
  {
    id: "azure-sands-resort",
    name: "Azure Sands Resort",
    city: "Goa",
    area: "South Goa",
    tagline: "Vows at the edge of the sea",
    description:
      "A private stretch of beach with sunset ceremony decks, candlelit dining under the trees and lounge seating on the sand.",
    eventTypes: ["wedding", "private-party"],
    capacityMin: 50,
    capacityMax: 400,
    pricePerDay: 380000,
    amenities: ["Private beach", "Sunset deck", "Bar and lounge", "Guest rooms", "Sound system"],
    featured: true,
  },
  {
    id: "the-grand-crystal",
    name: "The Grand Crystal",
    city: "Mumbai",
    area: "Lower Parel",
    tagline: "Chandeliers, scale and city lights",
    description:
      "A pillar-free ballroom with crystal chandeliers, a full stage and floor-to-ceiling city views. Equally at home with a gala, a launch or a reception.",
    eventTypes: ["wedding", "corporate", "banquet"],
    capacityMin: 100,
    capacityMax: 1200,
    pricePerDay: 650000,
    amenities: ["Pillar-free hall", "Stage and AV", "Green rooms", "Valet parking", "Multi-cuisine catering"],
    featured: true,
  },
  {
    id: "verdant-lawns",
    name: "Verdant Lawns",
    city: "Pune",
    area: "Mulshi",
    tagline: "Open lawns under string lights",
    description:
      "Landscaped lawns, a stone-ruin garden path and floral arch spots, ideal for evening ceremonies and large outdoor celebrations.",
    eventTypes: ["wedding", "outdoor", "private-party"],
    capacityMin: 100,
    capacityMax: 1500,
    pricePerDay: 300000,
    amenities: ["Garden lawns", "Covered backup hall", "Ample parking", "Bridal room", "Power backup"],
    featured: true,
  },
  {
    id: "skyline-terrace",
    name: "Skyline Terrace",
    city: "Bengaluru",
    area: "Indiranagar",
    tagline: "Cocktails above the city",
    description:
      "A rooftop lounge with skyline views, a cocktail bar and fire pit seating. Built for intimate parties and after-work launches.",
    eventTypes: ["private-party", "corporate"],
    capacityMin: 30,
    capacityMax: 200,
    pricePerDay: 120000,
    amenities: ["Rooftop bar", "Fire pit", "DJ console", "Skyline views", "Lounge seating"],
    featured: false,
  },
  {
    id: "summit-conference-centre",
    name: "Summit Conference Centre",
    city: "Bengaluru",
    area: "Whitefield",
    tagline: "Where big meetings happen",
    description:
      "A 600-seat auditorium, flexible breakout rooms and a networking lounge, with broadcast-grade AV and high-speed internet throughout.",
    eventTypes: ["corporate"],
    capacityMin: 50,
    capacityMax: 600,
    pricePerDay: 150000,
    amenities: ["Auditorium", "Breakout rooms", "Live streaming", "High-speed Wi-Fi", "Catering"],
    featured: false,
  },
  {
    id: "misty-shores-resort",
    name: "Misty Shores Resort",
    city: "Lonavala",
    area: "Pawna Lake",
    tagline: "Lakeside calm, hills beyond",
    description:
      "Floating bungalows, a lakeside gazebo and misty hill views. A quiet setting for outdoor weddings and leadership retreats.",
    eventTypes: ["wedding", "outdoor", "corporate"],
    capacityMin: 80,
    capacityMax: 500,
    pricePerDay: 280000,
    amenities: ["Lakeside gazebo", "Lake cottages", "Bonfire area", "Boat rides", "Event lawn"],
    featured: true,
  },
].map((v) => ({ ...v, images: pics(v.id) }));
