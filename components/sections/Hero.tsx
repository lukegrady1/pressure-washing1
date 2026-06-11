import Image from "next/image";
import { Container } from "@/components/ui/Section";
import { HeroContent } from "./HeroContent";

// Full-bleed dusk photo + dark gradient overlay; left-aligned content.
// Server component — only the animated text block is a client leaf.
export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] items-center overflow-hidden"
    >
      {/* TODO: replace hero.svg with real dusk pressure-washing photography. */}
      <Image
        src="/images/hero.svg"
        alt="Technician pressure washing a driveway at dusk, water spray catching the light"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Overlay: coal-heavy on the left (desktop), bottom-heavy on mobile. */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-coal via-coal/70 to-coal/30 md:bg-gradient-to-r md:from-coal/95 md:via-coal/70 md:to-coal/40"
        aria-hidden
      />
      <Container className="relative z-10 w-full py-28">
        <HeroContent />
      </Container>
    </section>
  );
}
