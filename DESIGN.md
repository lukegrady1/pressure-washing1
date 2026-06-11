# DESIGN.md — Pro Pressure Washing

**Client:** Pro Pressure Washing — Holden, MA
**Phone:** (508) 736-0089
**Primary conversion goal:** Quote form submission (GHL webhook) or tap-to-call
**Design read:** Local-trade landing site for homeowners, with a dark industrial "raw power" language — bold condensed type, charcoal base, high-vis accent. Deliberately the opposite of the soft white/blue local-services template. Variance 7 / Motion 6 / Density 4.

---

## 1. Design Concept

**"Industrial power, residential trust."** The site should feel like professional-grade equipment: dark, heavy, confident. The visual metaphor is the machine itself — high-PSI, high-vis, no fluff. What keeps it from feeling cold: warm photography of real Holden-area homes, generous human proof (reviews, faces, towns), and a relentlessly easy path to a quote.

This is NOT the clean white/navy aesthetic. No soft pastels, no rounded-everything, no glassmorphism. Sharp edges, hard contrast, one loud accent color used like a highlighter.

---

## 2. Design Tokens

Define in `app/globals.css` under `@theme` (Tailwind v4).

### Colors

| Token | Value | Usage |
|---|---|---|
| `--color-coal` | `#101214` | Page background |
| `--color-coal-800` | `#1A1D20` | Section alternation, cards |
| `--color-coal-700` | `#24282C` | Card hover, borders-on-dark |
| `--color-steel` | `#9BA3AB` | Secondary/body text on dark |
| `--color-white` | `#F4F6F7` | Headlines, primary text (slightly off-white, never `#FFF`) |
| `--color-volt` | `#D7FF3E` | THE accent. CTAs, highlights, stat numerals, active states. High-vis chartreuse — reads like safety gear |
| `--color-volt-dim` | `#A8C92F` | Volt hover state |
| `--color-blast` | `#2EA8FF` | Water-blue, used ONLY for the before/after slider handle, link hovers, and small water-spray graphic accents. Never for CTAs |
| `--color-danger` | `#FF5C39` | Used once: the "before" labels and grime/problem callouts |

**Rules:** Volt never appears as large background fills — buttons, underlines, numerals, and small badges only. One volt element per viewport max (besides the sticky CTA). Body text on coal is `--color-steel`; never put steel-on-coal-800 below 4.5:1 contrast.

### Typography

- **Display:** `Archivo Black` (next/font, Google) — hero headline, section headlines, big stats. Always uppercase for H1/H2, tracking `-0.01em`, line-height 0.95.
- **Body/UI:** `Inter Tight` (next/font) — body, nav, buttons, forms. Buttons uppercase, weight 700, tracking `0.04em`.
- Load both via `next/font/google` with `display: swap`. No `<link>` tags.

| Style | Spec |
|---|---|
| H1 (hero) | Archivo Black, uppercase, `clamp(2.5rem, 7vw, 5.5rem)`, white with one word in volt |
| H2 (section) | Archivo Black, uppercase, `clamp(1.75rem, 4vw, 3rem)` |
| Eyebrow | Inter Tight 700, uppercase, 0.8125rem, tracking `0.12em`, volt |
| Body | Inter Tight 400, 1.0625rem, steel, line-height 1.65, max-w-prose |
| Stat numeral | Archivo Black, `clamp(2.5rem, 5vw, 4rem)`, volt |

### Spacing, radius, borders

- Section vertical padding: `py-20 md:py-28`. Container: `max-w-[1320px] mx-auto px-5 md:px-8`.
- Radius: `4px` on buttons/inputs, `8px` on cards/images. Nothing pill-shaped except the floating call button.
- Card borders: `1px solid var(--color-coal-700)`. No drop shadows on dark — separation comes from background steps (coal → coal-800) and borders.
- Recurring motif: a 3px volt rule used as an underline accent beneath H2s (48px wide, left-aligned).

---

## 3. Page Structure (single homepage, top to bottom)

### 3.1 Announcement bar
28px tall, volt background, coal text, Inter Tight 700 uppercase 0.75rem, centered: `SPRING SLOTS FILLING FAST — FREE QUOTES IN UNDER 60 SECONDS`. Dismissible (X icon, persists via state only, no storage APIs).

### 3.2 Header (sticky)
Coal at 90% opacity with `backdrop-blur-sm`, border-bottom `coal-700`. Left: wordmark — "PRO" in volt + "PRESSURE WASHING" in white, Archivo Black. Center nav (desktop): Services / Results / Reviews / Service Area — Inter Tight 600, steel, white on hover with a 2px volt underline that animates in (Motion `layoutId` underline). Right: `(508) 736-0089` with Phosphor `Phone` icon (steel, white on hover), and primary button **GET MY FREE QUOTE** (volt bg, coal text). Mobile: wordmark + hamburger (Phosphor `List`) opening a full-screen coal overlay menu with oversized Archivo Black links and the phone number pinned at the bottom.

### 3.3 Hero
`min-h-[100dvh]` (never `h-screen`), full-bleed background photo: dusk/low-light shot of a technician pressure washing a driveway, water spray catching light. Dark gradient overlay (`coal` 92% at left → 40% at right on desktop; bottom-heavy on mobile) so text sits on the darkest zone.

Left-aligned content (NOT centered — anti-default):
- Eyebrow: `HOLDEN, MA — LICENSED & INSURED`
- H1: `WE BLAST AWAY YEARS OF GRIME IN ONE AFTERNOON.` — the word `BLAST` in volt.
- Subhead (steel, max 52ch): `Driveways, siding, decks, and roofs across Holden and Wachusett-area towns. Free quote in 60 seconds — most jobs done in a single visit.`
- CTA row: primary **GET MY FREE QUOTE** (volt) + secondary **SEE THE RESULTS** (1px white border, transparent, scrolls to §3.5).
- Trust strip below CTAs, single row, steel, separated by volt dot glyphs: `★ 4.9 Google rating` · `Fully insured` · `Re-clean guarantee`. Stars in volt.

**Motion:** content fades/rises in staggered (Motion, 0.08s stagger, 24px y-offset, once on load). Respect `prefers-reduced-motion`.

### 3.4 Stat band
Coal-800 band, 3-up grid (`grid grid-cols-1 sm:grid-cols-3`): `300+ / HOMES & DRIVEWAYS CLEANED`, `4.9★ / AVERAGE GOOGLE RATING`, `1 DAY / MOST JOBS, START TO FINISH`. Numerals in volt Archivo Black, labels in steel uppercase. Numerals count up on scroll-into-view via Motion `useMotionValue` + `animate` (NOT useState ticks).

### 3.5 Results — Before/After (the centerpiece)
Coal background. Eyebrow `THE PROOF`, H2 `DIRT DOESN'T STAND A CHANCE.`

Layout: one oversized featured comparison slider (full container width, 16:9) + a 2-up row of smaller sliders beneath (stack on mobile). Use `react-compare-slider`; handle styled as a blast-blue circle with Phosphor `ArrowsHorizontal` icon, 2px blast vertical divider line. Corner labels: `BEFORE` tag in danger, `AFTER` tag in volt — 4px radius chips, coal text, Inter Tight 700 uppercase 0.75rem. Caption under each: `Driveway — Holden, MA`, `Vinyl siding — Rutland, MA`, `Patio — Paxton, MA` (steel, 0.875rem).

### 3.6 Services
Coal-800. Eyebrow `WHAT WE CLEAN`, H2 `PICK YOUR PROBLEM.`

4 cards, `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5`. Each card: top photo (4:3, 8px radius), Phosphor icon (volt, 28px, `strokeWeight` consistent), title in white Archivo Black 1.125rem uppercase, one-line benefit in steel, footer link `GET A QUOTE` in volt with `ArrowRight` icon that translates 4px right on hover.

| Service | Icon | Benefit line |
|---|---|---|
| House Washing | `HouseLine` | Soft wash that kills mold and mildew without blasting your siding |
| Driveway & Concrete | `RoadHorizon` | Oil stains, tire marks, and years of grime — gone in one visit |
| Deck & Patio | `Tree` | Guest-ready outdoor spaces before the weekend hits |
| Roof Cleaning | `Lightning` | Kill the black streaks and add years to your shingles |

Card hover: background coal-800 → coal-700, border-color → steel at 30%, 150ms ease. No lift/scale.

### 3.7 How it works
Coal. Eyebrow `DEAD SIMPLE`, H2 `QUOTE TO CLEAN IN THREE STEPS.` Horizontal 3-step layout with oversized ghost numerals (`01 02 03`, Archivo Black, coal-700 color, behind each step's content):
1. **TEXT US A PHOTO** — Snap your driveway or siding, get a real quote within the hour. No site-visit games.
2. **WE SHOW UP ON TIME** — Uniformed, insured, professional-grade equipment. Most jobs done same day.
3. **LOVE IT OR IT'S FREE** — Not thrilled? We come back and re-clean at no charge.

Steps connected on desktop by a 1px dashed coal-700 horizontal line. Stagger-reveal on scroll.

### 3.8 Reviews
Coal-800. Eyebrow `THE NEIGHBORS TALK`, H2 `HOLDEN HOMEOWNERS, UNFILTERED.` 3 testimonial cards: 5 volt stars (Phosphor `Star` weight="fill"), quote in white 1.0625rem, attribution in steel (`Mike R. — Holden`, `Sarah T. — Rutland`, `Dave M. — Sterling`). "Reviewed on Google" line with Google "G" mark, bottom of section, centered. Cards have the standard border treatment; the middle card gets a 1px volt border as a subtle featured state.

*(Use placeholder quotes flagged with `{/* TODO: real review text from GBP */}` — never ship fabricated reviews.)*

### 3.9 Service area
Coal. Split layout: left — eyebrow `WHERE WE WORK`, H2 `HOLDEN AND EVERYTHING AROUND IT.`, body line, then a two-column town list (volt `MapPin` icon per item): Holden, Rutland, Paxton, Sterling, Princeton, West Boylston, Boylston, Jefferson, Worcester, Shrewsbury. Each town is a link → `/pressure-washing-{town}-ma` (programmatic SEO pages, same `generateStaticParams` pattern as GBL). Right — stylized dark map graphic: coal-800 panel with abstract volt radius rings centered on Holden (SVG, not an embedded map). Below list: `Don't see your town? Text (508) 736-0089 — we probably cover you.`

### 3.10 FAQ
Coal-800. H2 `STRAIGHT ANSWERS.` Accordion (5 items, Radix or hand-rolled with proper `aria-expanded`): pricing, siding/plant safety, job duration, "do I need to be home", insurance. Trigger: white Inter Tight 600 with Phosphor `Plus` rotating 45° to close-state via Motion. 1px coal-700 dividers, no card chrome.

### 3.11 Final CTA + quote form
Full-width coal section with a subtle volt-tinted radial glow behind the form panel (radial-gradient, volt at 6% opacity — the one permitted large-ish volt presence). Two-column: left — H2 `GET YOUR FREE QUOTE BEFORE THE SCHEDULE FILLS UP.`, supporting line, and a large tap-to-call block: Phosphor `Phone` in volt + `(508) 736-0089` in Archivo Black white, `href="tel:+15087360089"`.

Right — the form, coal-800 panel, 8px radius, 1px coal-700 border:
- Fields (exactly 4): Name → Phone → Address → Service (select: House Washing / Driveway & Concrete / Deck & Patio / Roof Cleaning / Not Sure).
- Inputs: coal background, coal-700 border, white text, volt border + volt 20% ring on focus. Labels above inputs (no placeholder-as-label).
- Submit: full-width volt button **SEND MY FREE QUOTE →**.
- Under button, steel 0.8125rem: `We reply by text within the hour during business hours.`
- POST to GHL inbound webhook (env var `NEXT_PUBLIC_GHL_WEBHOOK_URL`), optimistic success state swapping the form for a checkmark + `Got it — expect a text from (508) 736-0089 shortly.` Handle failure with inline error + the phone number as fallback.

### 3.12 Footer
Coal, top border coal-700. 4 columns → stacked mobile: (1) wordmark + one-liner + license/insured line, (2) Services links, (3) Towns links (SEO), (4) NAP block — `Pro Pressure Washing · Holden, MA · (508) 736-0089` marked up with LocalBusiness JSON-LD (include `areaServed` towns, `telephone`, `aggregateRating` only if real). Bottom row: copyright, privacy link.

### 3.13 Mobile sticky bar
Fixed bottom bar, mobile only (`lg:hidden`), coal-800 with top border, two equal buttons: **CALL NOW** (transparent, 1px volt border, volt text, `tel:` link) and **FREE QUOTE** (volt fill, coal text, scrolls to §3.11). Add `pb-[72px]` to footer so content isn't trapped behind it. Hide while §3.11 form is in viewport (IntersectionObserver) to avoid doubled CTAs.

---

## 4. Motion Spec

- Library: Motion — `import { motion } from "motion/react"`. Every animated component is an isolated `'use client'` leaf; sections themselves stay Server Components.
- Scroll reveals: `whileInView`, `once: true`, y 24px → 0, opacity 0 → 1, 0.5s `easeOut`, 0.08s stagger within groups. No infinite loops anywhere.
- Continuous values (stat count-up, nav underline) use `useMotionValue`/`layoutId` — never `useState` per frame.
- Wrap everything in a `prefers-reduced-motion` check: reduced → opacity-only, no transforms, no count-up.
- Total motion budget: nothing animates longer than 0.6s; the page should feel heavy and instant, not floaty.

---

## 5. Build Notes (stack + structure)

- **Stack:** Next.js App Router, TypeScript, Tailwind v4 (`@tailwindcss/postcss`), Motion, `@phosphor-icons/react` (one icon family only, `weight="bold"` default), `react-compare-slider`, deployed to Netlify/Vercel per standard pipeline.
- **Components:** `components/sections/` — `AnnouncementBar`, `Header`, `Hero`, `StatBand`, `Results`, `Services`, `HowItWorks`, `Reviews`, `ServiceArea`, `Faq`, `QuoteCta`, `Footer`, `MobileStickyBar`. Shared: `components/ui/Button.tsx` (variants: `volt`, `ghost`, `outline-volt`), `SectionHeading.tsx` (eyebrow + H2 + volt rule), `CompareCard.tsx`.
- **Images:** `next/image`, AVIF/WebP, hero gets `priority`. All before/after pairs identical dimensions.
- **SEO:** Title `Pressure Washing Holden MA | Pro Pressure Washing — Free Quotes`. Meta description ~150 chars with Holden + phone. One `<h1>` only (hero). Town links wire into the programmatic location-page pattern (`/pressure-washing-[town]-ma` via `generateStaticParams`).
- **Accessibility:** all interactive elements keyboard-reachable, focus-visible ring in volt, accordion uses `aria-expanded`/`aria-controls`, form inputs have real `<label>`s, contrast checked on every steel-on-dark pairing.
- **Perf targets:** Lighthouse mobile 90+, LCP = hero image (preload), zero CLS from font swap (size-adjust via next/font), defer compare-slider hydration below the fold.

---

## 6. What NOT to do

- No gradients except the two specified overlays (hero photo, CTA glow).
- No volt backgrounds on large surfaces. No blast-blue buttons.
- No centered hero, no three-equal-feature-card hero pattern, no glassmorphism, no Inter+slate default look.
- No emoji anywhere. Phosphor glyphs only.
- No fabricated review copy or made-up stats shipped to production — placeholders must be flagged for replacement with real GBP data.
- No `h-screen`, no flex percentage math — `min-h-[100dvh]` and CSS Grid.