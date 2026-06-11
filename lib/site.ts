// Single source of truth for NAP + business facts. Used by metadata,
// JSON-LD, header, footer, and the tap-to-call blocks.

export const site = {
  name: "Pro Pressure Washing",
  city: "Holden",
  state: "MA",
  phoneDisplay: "(508) 736-0089",
  phoneHref: "tel:+15087360089",
  rating: "4.9",
  // TODO: replace with the canonical production domain before launch.
  url: "https://propressurewashingholden.com",
  // GHL inbound webhook — set in env. Falls back to empty string (form shows
  // the call-us fallback if unset).
  ghlWebhookEnv: "NEXT_PUBLIC_GHL_WEBHOOK_URL",
} as const;

export const services = [
  {
    slug: "house-washing",
    title: "House Washing",
    icon: "HouseLine",
    benefit:
      "Soft wash that kills mold and mildew without blasting your siding",
    image: "/images/service-house.svg",
  },
  {
    slug: "driveway-concrete",
    title: "Driveway & Concrete",
    icon: "RoadHorizon",
    benefit: "Oil stains, tire marks, and years of grime — gone in one visit",
    image: "/images/service-driveway.svg",
  },
  {
    slug: "deck-patio",
    title: "Deck & Patio",
    icon: "Tree",
    benefit: "Guest-ready outdoor spaces before the weekend hits",
    image: "/images/service-deck.svg",
  },
  {
    slug: "roof-cleaning",
    title: "Roof Cleaning",
    icon: "Lightning",
    benefit: "Kill the black streaks and add years to your shingles",
    image: "/images/service-roof.svg",
  },
] as const;

export const serviceSelectOptions = [
  "House Washing",
  "Driveway & Concrete",
  "Deck & Patio",
  "Roof Cleaning",
  "Not Sure",
] as const;
