"use client";

import { useEffect, useState } from "react";
import { Phone } from "@phosphor-icons/react";
import { site } from "@/lib/site";

// Fixed bottom CTA bar (mobile only). Hidden while the §3.11 quote form is in
// view to avoid doubled CTAs.
export function MobileStickyBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("quote");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={hidden}
      className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-3 border-t border-coal-700 bg-coal-800 p-3 transition-transform duration-200 lg:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <a
        href={site.phoneHref}
        className="flex items-center justify-center gap-2 rounded-[4px] border border-volt px-4 py-3 font-sans text-sm font-bold uppercase tracking-[0.04em] text-volt"
      >
        <Phone size={18} weight="bold" />
        Call Now
      </a>
      <a
        href="#quote"
        className="flex items-center justify-center rounded-[4px] bg-volt px-4 py-3 font-sans text-sm font-bold uppercase tracking-[0.04em] text-coal"
      >
        Free Quote
      </a>
    </div>
  );
}
