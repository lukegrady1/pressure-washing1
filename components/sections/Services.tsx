import Image from "next/image";
import {
  HouseLine,
  RoadHorizon,
  Tree,
  Lightning,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { services } from "@/lib/site";

const icons: Record<string, typeof HouseLine> = {
  HouseLine,
  RoadHorizon,
  Tree,
  Lightning,
};

export function Services() {
  return (
    <Section id="services" tone="coal-800" labelledBy="services-heading">
      <Reveal>
        <SectionHeading eyebrow="What We Clean" id="services-heading">
          Pick Your Problem.
        </SectionHeading>
      </Reveal>

      <Reveal
        stagger
        as="div"
        className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
      >
        {services.map((s) => {
          const IconCmp = icons[s.icon];
          return (
            <RevealItem
              key={s.slug}
              as="article"
              className="group flex flex-col overflow-hidden rounded-[8px] border border-coal-700 bg-coal-800 transition-colors duration-150 hover:border-steel/30 hover:bg-coal-700"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* TODO: replace with real photo of this service. */}
                <Image
                  src={s.image}
                  alt={`${s.title} — Holden, MA`}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <IconCmp size={28} weight="bold" className="text-volt" />
                <h3 className="font-display text-[1.125rem] uppercase text-white">
                  {s.title}
                </h3>
                <p className="flex-1 font-sans text-[0.9375rem] leading-relaxed text-steel">
                  {s.benefit}
                </p>
                <a
                  href="#quote"
                  className="mt-1 inline-flex items-center gap-1.5 font-sans text-sm font-bold uppercase tracking-[0.04em] text-volt"
                >
                  Get a Quote
                  <ArrowRight
                    size={16}
                    weight="bold"
                    className="transition-transform duration-150 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </RevealItem>
          );
        })}
      </Reveal>
    </Section>
  );
}
