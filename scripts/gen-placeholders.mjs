// Generates flagged SVG placeholder imagery for the build.
// TODO: replace every file in /public/images with real Holden-area photography
// before production launch. These are layout placeholders only.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

const COAL = "#101214";
const COAL800 = "#1a1d20";
const COAL700 = "#24282c";
const STEEL = "#9ba3ab";
const VOLT = "#d7ff3e";

// Deterministic pseudo-random so output is stable across runs.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

function noise(seed, count, w, h, color, opacity) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = (r() * w).toFixed(1);
    const y = (r() * h).toFixed(1);
    const rad = (r() * 2 + 0.4).toFixed(2);
    out += `<circle cx="${x}" cy="${y}" r="${rad}" fill="${color}" opacity="${(r() * opacity).toFixed(2)}"/>`;
  }
  return out;
}

function svg(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">${body}</svg>`;
}

// A photo-ish dark panel with a diagonal "spray light" sweep and a label.
function photoPanel({ w, h, seed, label, grime = false, base = COAL800, accent = VOLT }) {
  const grad = `
    <defs>
      <linearGradient id="g${seed}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${base}"/>
        <stop offset="1" stop-color="${COAL}"/>
      </linearGradient>
      <radialGradient id="spray${seed}" cx="0.7" cy="0.25" r="0.8">
        <stop offset="0" stop-color="${accent}" stop-opacity="0.12"/>
        <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>`;
  const dirt = grime
    ? noise(seed + 99, Math.round((w * h) / 700), w, h, "#3a2f22", 0.5) +
      noise(seed + 7, Math.round((w * h) / 2200), w, h, "#000000", 0.6)
    : noise(seed + 3, Math.round((w * h) / 5000), w, h, STEEL, 0.18);
  const beam = `<polygon points="${w * 0.55},0 ${w},0 ${w},${h * 0.6} ${w * 0.3},${h}" fill="url(#spray${seed})"/>`;
  const labelChip = label
    ? `<g font-family="Inter Tight, sans-serif" font-weight="700">
         <text x="${w / 2}" y="${h / 2}" fill="${STEEL}" font-size="${Math.round(w / 26)}" text-anchor="middle" letter-spacing="3" opacity="0.55">${label}</text>
         <text x="${w / 2}" y="${h / 2 + Math.round(w / 20)}" fill="${accent}" font-size="${Math.round(w / 52)}" text-anchor="middle" letter-spacing="4" opacity="0.65">PLACEHOLDER</text>
       </g>`
    : "";
  return svg(
    w,
    h,
    `${grad}<rect width="${w}" height="${h}" fill="url(#g${seed})"/>${dirt}${beam}${labelChip}`
  );
}

const files = {};

// Hero — wide dusk driveway scene
files["hero.svg"] = photoPanel({
  w: 1600,
  h: 1000,
  seed: 11,
  label: "DRIVEWAY AT DUSK",
  base: "#16191c",
});

// Services (4:3)
files["service-house.svg"] = photoPanel({ w: 800, h: 600, seed: 21, label: "HOUSE WASH" });
files["service-driveway.svg"] = photoPanel({ w: 800, h: 600, seed: 22, label: "DRIVEWAY" });
files["service-deck.svg"] = photoPanel({ w: 800, h: 600, seed: 23, label: "DECK & PATIO" });
files["service-roof.svg"] = photoPanel({ w: 800, h: 600, seed: 24, label: "ROOF" });

// Before/After pairs (16:9 + 4:3) — "before" is grimy, "after" is clean
const pairs = [
  ["driveway", "DRIVEWAY — HOLDEN"],
  ["siding", "VINYL SIDING — RUTLAND"],
  ["patio", "PATIO — PAXTON"],
];
for (const [key, label] of pairs) {
  files[`before-${key}.svg`] = photoPanel({
    w: 1280,
    h: 720,
    seed: key.length * 31 + 1,
    label: `BEFORE · ${label}`,
    grime: true,
    accent: "#ff5c39",
  });
  files[`after-${key}.svg`] = photoPanel({
    w: 1280,
    h: 720,
    seed: key.length * 31 + 2,
    label: `AFTER · ${label}`,
    grime: false,
  });
}

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(OUT, name), content);
}
console.log(`Wrote ${Object.keys(files).length} placeholder SVGs to public/images`);
