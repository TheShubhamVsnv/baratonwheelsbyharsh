// ─────────────────────────────────────────────────────────────
// All of Harsh's business details live here. Edit this file to
// change the brand, contact details or service area site-wide.
// ─────────────────────────────────────────────────────────────

export const site = {
  brandName: "Luxury Baraat by Harsh",
  ownerName: "Harsh", // short name used in buttons ("Talk to Harsh")
  ownerFullName: "Harsh Singh Rajput",
  tagline: "Your baraat deserves a stage. We bring it to your gate.",
  city: "Ajmer",
  serviceCities: ["Ajmer", "Pushkar", "Jaipur", "Udaipur", "Jodhpur", "Kishangarh"],
  serviceArea: "All of Rajasthan",
  whatsappNumber: "918824693793", // digits only, with country code
  phone: "+91 88246 93793",
  phoneHref: "tel:+918824693793",
  instagramHandle: "@luxury_baraat_by_harsh",
  instagramUrl: "https://www.instagram.com/luxury_baraat_by_harsh/",
  // TODO(Harsh): replace with the real address and Google Maps link
  address: "[ Full address — Ajmer, Rajasthan ]",
  mapsUrl: "https://maps.google.com/?q=Ajmer,Rajasthan",
  domain: "baratonwheelsbyharsh.com",
  url: "https://baratonwheelsbyharsh.com",
  // TODO(Harsh): replace with real coordinates of the address
  geo: { lat: 26.4499, lng: 74.6399 },
  logo: "/images/logo-badge.png", // emblem from Harsh's logo; full logo at /images/logo-full.jpg
  logoFull: "/images/logo-full.jpg",
  defaultTheme: "system" as "light" | "dark" | "system",
  founderStory: [
    // TODO(Harsh): replace with Harsh's own 3–4 line story.
    "[ How it started — e.g. the first baraat Harsh ran, and why he decided to build his own trucks. ]",
    "[ What makes him different — e.g. his own team, his own trucks, and being there on the night himself. ]",
  ],
  founderQuote: {
    line1: "The groom walks once.",
    line2: "We make sure the whole city sees it.",
  },
  // TODO(Harsh): replace with Harsh's portrait; until then the brand logo shows.
  founderPhoto: null as string | null,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const seoTitle = (page: string) =>
  `${page} | ${site.brandName} — Baraat Truck & DJ on Wheels in ${site.city}`;
