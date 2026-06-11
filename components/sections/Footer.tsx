import Link from "next/link";
import { Container } from "@/components/ui/Section";
import { site, services } from "@/lib/site";
import { towns } from "@/lib/towns";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-coal-700 bg-coal pb-[72px] pt-16 lg:pb-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <span className="font-display text-lg uppercase leading-none">
              <span className="text-volt">Pro</span>{" "}
              <span className="text-white">Pressure Washing</span>
            </span>
            <p className="max-w-xs font-sans text-sm leading-relaxed text-steel">
              Professional-grade exterior cleaning for Holden and the
              Wachusett-area towns. Driveways, siding, decks, and roofs.
            </p>
            <p className="font-sans text-sm text-steel">Licensed &amp; insured.</p>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="font-sans text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-white">
              Services
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <a
                    href="#services"
                    className="font-sans text-sm text-steel transition-colors hover:text-volt"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Towns (SEO) */}
          <nav aria-label="Service area">
            <h2 className="font-sans text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-white">
              Service Area
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {towns.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/${t.slug}`}
                    className="font-sans text-sm text-steel transition-colors hover:text-volt"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* NAP */}
          <div>
            <h2 className="font-sans text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-white">
              Contact
            </h2>
            <address className="mt-4 flex flex-col gap-2 font-sans text-sm not-italic text-steel">
              <span className="font-semibold text-white">{site.name}</span>
              <span>
                {site.city}, {site.state}
              </span>
              <a
                href={site.phoneHref}
                className="transition-colors hover:text-volt"
              >
                {site.phoneDisplay}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-coal-700 pt-6 font-sans text-[0.8125rem] text-steel sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <a href="#" className="transition-colors hover:text-volt">
            Privacy
          </a>
        </div>
      </Container>
    </footer>
  );
}
