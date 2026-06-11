import Link from "next/link";
import { MapPin } from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";
import { towns } from "@/lib/towns";

function RadiusMap() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="h-full w-full"
      role="img"
      aria-label="Service-area radius map centered on Holden, MA"
    >
      <rect width="400" height="400" fill="var(--color-coal-800)" />
      {/* Abstract street grid */}
      <g stroke="var(--color-coal-700)" strokeWidth="1">
        {[80, 160, 240, 320].map((p) => (
          <line key={`h${p}`} x1="0" y1={p} x2="400" y2={p} />
        ))}
        {[80, 160, 240, 320].map((p) => (
          <line key={`v${p}`} x1={p} y1="0" x2={p} y2="400" />
        ))}
      </g>
      {/* Concentric volt radius rings centered on Holden */}
      <g
        fill="none"
        stroke="var(--color-volt)"
        strokeOpacity="0.5"
        strokeWidth="1.5"
      >
        <circle cx="200" cy="200" r="60" />
        <circle cx="200" cy="200" r="115" strokeOpacity="0.32" />
        <circle cx="200" cy="200" r="170" strokeOpacity="0.18" />
      </g>
      {/* Holden marker */}
      <circle cx="200" cy="200" r="6" fill="var(--color-volt)" />
      <text
        x="200"
        y="184"
        textAnchor="middle"
        fill="var(--color-white)"
        fontFamily="var(--font-display)"
        fontSize="14"
        letterSpacing="1"
      >
        HOLDEN
      </text>
    </svg>
  );
}

export function ServiceArea() {
  return (
    <Section id="service-area" tone="coal" labelledBy="area-heading">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <Reveal className="flex flex-col gap-6">
          <SectionHeading eyebrow="Where We Work" id="area-heading">
            Holden and Everything Around It.
          </SectionHeading>
          <p className="max-w-prose font-sans text-[1.0625rem] leading-[1.65] text-steel">
            We cover Holden and the Wachusett-area towns around it. Find your
            town below for local pricing and recent jobs nearby.
          </p>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
            {towns.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/${t.slug}`}
                  className="group flex items-center gap-2 font-sans text-[1.0625rem] text-white transition-colors hover:text-volt"
                >
                  <MapPin
                    size={18}
                    weight="bold"
                    className="shrink-0 text-volt"
                  />
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>

          <p className="font-sans text-sm text-steel">
            Don&apos;t see your town? Text{" "}
            <a
              href={site.phoneHref}
              className="font-semibold text-white transition-colors hover:text-volt"
            >
              {site.phoneDisplay}
            </a>{" "}
            — we probably cover you.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="overflow-hidden rounded-[8px] border border-coal-700">
            <div className="aspect-square">
              <RadiusMap />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
