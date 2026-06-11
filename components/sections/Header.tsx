"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Phone, List, X } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { site } from "@/lib/site";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Reviews", href: "#reviews" },
  { label: "Service Area", href: "#service-area" },
];

function Wordmark() {
  return (
    <a
      href="#top"
      className="font-display text-lg uppercase tracking-[-0.01em] leading-none"
    >
      <span className="text-volt">Pro</span>{" "}
      <span className="text-white">Pressure Washing</span>
    </a>
  );
}

function DesktopNav() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <nav
      className="hidden items-center gap-7 lg:flex"
      onMouseLeave={() => setHovered(null)}
    >
      {NAV.map((item, i) => (
        <a
          key={item.href}
          href={item.href}
          onMouseEnter={() => setHovered(i)}
          className="relative py-1 font-sans text-sm font-semibold text-steel transition-colors hover:text-white"
        >
          {item.label}
          {hovered === i && (
            <motion.span
              layoutId="nav-underline"
              className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-volt"
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
            />
          )}
        </a>
      ))}
    </nav>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex flex-col bg-coal lg:hidden"
    >
      <div className="flex h-16 items-center justify-between px-5">
        <Wordmark />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 text-steel hover:text-white"
        >
          <X size={26} weight="bold" />
        </button>
      </div>
      <nav className="flex flex-1 flex-col justify-center gap-2 px-5">
        {NAV.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="font-display text-4xl uppercase text-white"
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="border-t border-coal-700 p-5">
        <a
          href={site.phoneHref}
          className="flex items-center gap-2 font-display text-2xl text-white"
        >
          <Phone size={22} weight="bold" className="text-volt" />
          {site.phoneDisplay}
        </a>
      </div>
    </motion.div>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-coal-700 bg-coal/90 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Wordmark />
          <DesktopNav />
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={site.phoneHref}
              className="flex items-center gap-2 font-sans text-sm font-semibold text-steel transition-colors hover:text-white"
            >
              <Phone size={18} weight="bold" />
              {site.phoneDisplay}
            </a>
            <Button href="#quote" variant="volt">
              Get My Free Quote
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="p-2 text-steel hover:text-white lg:hidden"
          >
            <List size={26} weight="bold" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </header>
  );
}
