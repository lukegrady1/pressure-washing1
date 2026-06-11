import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CompareCard } from "@/components/ui/CompareCard";
import { Reveal } from "@/components/motion/Reveal";

export function Results() {
  return (
    <Section id="results" tone="coal" labelledBy="results-heading">
      <Reveal>
        <SectionHeading eyebrow="The Proof" id="results-heading">
          Dirt Doesn&apos;t Stand a Chance.
        </SectionHeading>
      </Reveal>

      <div className="mt-12 flex flex-col gap-6">
        <Reveal>
          <CompareCard
            featured
            beforeSrc="/images/before-driveway.svg"
            afterSrc="/images/after-driveway.svg"
            alt="driveway in Holden, MA"
            caption="Driveway — Holden, MA"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal>
            <CompareCard
              beforeSrc="/images/before-siding.svg"
              afterSrc="/images/after-siding.svg"
              alt="vinyl siding in Rutland, MA"
              caption="Vinyl siding — Rutland, MA"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <CompareCard
              beforeSrc="/images/before-patio.svg"
              afterSrc="/images/after-patio.svg"
              alt="patio in Paxton, MA"
              caption="Patio — Paxton, MA"
            />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
