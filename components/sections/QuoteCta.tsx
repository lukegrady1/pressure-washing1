import { Phone } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { QuoteForm } from "./QuoteForm";
import { site } from "@/lib/site";

export function QuoteCta() {
  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="relative overflow-hidden bg-coal py-20 md:py-28"
    >
      {/* The one permitted larger volt presence: a faint radial glow. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 75% 45%, rgba(215,255,62,0.06), transparent 70%)",
        }}
        aria-hidden
      />
      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-6">
            <h2
              id="quote-heading"
              className="font-display uppercase text-white text-[clamp(1.75rem,4vw,3rem)]"
            >
              Get Your Free Quote Before the Schedule Fills Up.
            </h2>
            <p className="max-w-prose font-sans text-[1.0625rem] leading-[1.65] text-steel">
              Text a photo or fill out the form — we&apos;ll send a real quote
              within the hour during business hours. Most jobs are done in a
              single visit.
            </p>
            <a
              href={site.phoneHref}
              className="group inline-flex items-center gap-3"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-[4px] border border-coal-700 bg-coal-800 transition-colors group-hover:border-volt">
                <Phone size={24} weight="bold" className="text-volt" />
              </span>
              <span className="font-display text-3xl text-white md:text-4xl">
                {site.phoneDisplay}
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.08}>
            <QuoteForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
