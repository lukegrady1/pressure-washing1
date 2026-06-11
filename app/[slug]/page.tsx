import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Star } from "@phosphor-icons/react/dist/ssr";
import { AnnouncementBar } from "@/components/sections/AnnouncementBar";
import { Header } from "@/components/sections/Header";
import { StatBand } from "@/components/sections/StatBand";
import { Results } from "@/components/sections/Results";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Reviews } from "@/components/sections/Reviews";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { Faq } from "@/components/sections/Faq";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { Footer } from "@/components/sections/Footer";
import { MobileStickyBar } from "@/components/sections/MobileStickyBar";
import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { towns, townFromSlug } from "@/lib/towns";

// Only the generated town slugs are valid; everything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return towns.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const town = townFromSlug(slug);
  if (!town) return {};
  const title = `Pressure Washing ${town.name}, MA | Pro Pressure Washing`;
  const description = `Professional pressure washing in ${town.name}, MA — driveways, siding, decks & roofs. Free quote in 60 seconds. Call (508) 736-0089.`;
  return {
    title,
    description,
    alternates: { canonical: `/${town.slug}` },
    openGraph: { title, description, type: "website" },
  };
}

function LocationHero({ townName }: { townName: string }) {
  return (
    <section className="relative flex min-h-[70dvh] items-center overflow-hidden">
      <Image
        src="/images/hero.svg"
        alt={`Pressure washing a driveway in ${townName}, MA at dusk`}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-coal via-coal/70 to-coal/30 md:bg-gradient-to-r md:from-coal/95 md:via-coal/70 md:to-coal/40"
        aria-hidden
      />
      <Container className="relative z-10 w-full py-24">
        <Reveal className="flex max-w-2xl flex-col items-start gap-6">
          <span className="font-sans text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-volt">
            {townName}, MA — Licensed &amp; Insured
          </span>
          <h1 className="font-display uppercase text-white text-[clamp(2.5rem,7vw,5rem)]">
            Pressure Washing in{" "}
            <span className="text-volt">{townName}</span>, MA.
          </h1>
          <p className="max-w-[52ch] font-sans text-[1.0625rem] leading-[1.65] text-steel">
            Driveways, siding, decks, and roofs for {townName} homeowners. Free
            quote in 60 seconds — most jobs done in a single visit.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button href="#quote" variant="volt" size="lg">
              Get My Free Quote
            </Button>
            <Button href="#results" variant="ghost" size="lg">
              See the Results
            </Button>
          </div>
          <div className="flex items-center gap-2 font-sans text-sm text-steel">
            <Star size={15} weight="fill" className="text-volt" />
            <span>{`4.9 Google rating · Serving ${townName} & nearby towns`}</span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default async function TownPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const town = townFromSlug(slug);
  if (!town) notFound();

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <LocationHero townName={town.name} />
        <StatBand />
        <Results />
        <Services />
        <HowItWorks />
        <Reviews />
        <ServiceArea />
        <Faq />
        <QuoteCta />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  );
}
