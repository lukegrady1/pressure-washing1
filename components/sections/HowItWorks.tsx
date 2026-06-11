import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/motion/Reveal";

const steps = [
  {
    n: "01",
    title: "Text Us a Photo",
    body: "Snap your driveway or siding, get a real quote within the hour. No site-visit games.",
  },
  {
    n: "02",
    title: "We Show Up On Time",
    body: "Uniformed, insured, professional-grade equipment. Most jobs done same day.",
  },
  {
    n: "03",
    title: "Love It or It's Free",
    body: "Not thrilled? We come back and re-clean at no charge.",
  },
];

export function HowItWorks() {
  return (
    <Section tone="coal" labelledBy="how-heading">
      <Reveal>
        <SectionHeading eyebrow="Dead Simple" id="how-heading">
          Quote to Clean in Three Steps.
        </SectionHeading>
      </Reveal>

      <div className="relative mt-14">
        {/* Dashed connector — desktop only, sits behind the numerals. */}
        <div
          className="absolute left-0 right-0 top-8 hidden border-t border-dashed border-coal-700 md:block"
          aria-hidden
        />
        <Reveal
          stagger
          as="ol"
          className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8"
        >
          {steps.map((step) => (
            <RevealItem key={step.n} as="li" className="relative">
              <span
                className="pointer-events-none absolute -top-4 left-0 font-display text-[5rem] leading-none text-coal-700 select-none"
                aria-hidden
              >
                {step.n}
              </span>
              <div className="relative pt-10">
                <h3 className="font-display text-xl uppercase text-white">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-prose font-sans text-[1.0625rem] leading-[1.65] text-steel">
                  {step.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
