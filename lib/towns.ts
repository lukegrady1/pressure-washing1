// Service-area towns. Drives the §3.9 list, footer SEO links, and the
// programmatic /pressure-washing-{town}-ma location pages.

export type Town = {
  name: string;
  slug: string; // full route slug, e.g. "pressure-washing-holden-ma"
};

const names = [
  "Holden",
  "Rutland",
  "Paxton",
  "Sterling",
  "Princeton",
  "West Boylston",
  "Boylston",
  "Jefferson",
  "Worcester",
  "Shrewsbury",
] as const;

export const towns: Town[] = names.map((name) => ({
  name,
  slug: `pressure-washing-${name.toLowerCase().replace(/\s+/g, "-")}-ma`,
}));

export function townFromSlug(slug: string): Town | undefined {
  return towns.find((t) => t.slug === slug);
}

// The bare town names, used for JSON-LD areaServed.
export const townNames = towns.map((t) => t.name);
