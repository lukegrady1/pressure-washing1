import { Star, GoogleLogo } from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { clsx } from "@/lib/clsx";

// TODO: real review text from GBP — these are placeholders, never ship as-is.
const reviews = [
  {
    quote:
      "Driveway looked brand new and they were done before lunch. Texted a photo in the morning, had a quote within the hour. Easiest contractor I've ever booked.",
    name: "Mike R.",
    town: "Holden",
  },
  {
    quote:
      "Our vinyl siding had green mildew all down the north side. They soft-washed the whole house and it looks years younger. Polite, on time, fully insured.",
    name: "Sarah T.",
    town: "Rutland",
  },
  {
    quote:
      "Black streaks on the roof were gone and the patio came out spotless. Fair price, no upsell, and they came back to touch up one spot for free.",
    name: "Dave M.",
    town: "Sterling",
  },
];

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={18} weight="fill" className="text-volt" />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <Section id="reviews" tone="coal-800" labelledBy="reviews-heading">
      <Reveal>
        <SectionHeading eyebrow="The Neighbors Talk" id="reviews-heading">
          Holden Homeowners, Unfiltered.
        </SectionHeading>
      </Reveal>

      <Reveal
        stagger
        as="div"
        className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
      >
        {reviews.map((r, i) => (
          <RevealItem
            key={r.name}
            as="figure"
            className={clsx(
              "flex flex-col gap-4 rounded-[8px] border bg-coal p-6",
              i === 1 ? "border-volt" : "border-coal-700"
            )}
          >
            <Stars />
            <blockquote className="font-sans text-[1.0625rem] leading-relaxed text-white">
              &ldquo;{r.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-auto font-sans text-sm text-steel">
              {r.name} — {r.town}
            </figcaption>
          </RevealItem>
        ))}
      </Reveal>

      <Reveal>
        <p className="mt-10 flex items-center justify-center gap-2 font-sans text-sm text-steel">
          <GoogleLogo size={18} weight="bold" className="text-white" />
          Reviewed on Google
        </p>
      </Reveal>
    </Section>
  );
}
