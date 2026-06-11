"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { Star } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;

const trust = ["4.9 Google rating", "Fully insured", "Re-clean guarantee"];

export function HeroContent() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex max-w-2xl flex-col items-start gap-6"
    >
      <motion.span
        variants={item}
        className="font-sans text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-volt"
      >
        Holden, MA — Licensed &amp; Insured
      </motion.span>

      <motion.h1
        variants={item}
        className="font-display uppercase text-white text-[clamp(2.5rem,7vw,5.5rem)]"
      >
        We <span className="text-volt">Blast</span> Away Years of Grime in One
        Afternoon.
      </motion.h1>

      <motion.p
        variants={item}
        className="max-w-[52ch] font-sans text-[1.0625rem] leading-[1.65] text-steel"
      >
        Driveways, siding, decks, and roofs across Holden and Wachusett-area
        towns. Free quote in 60 seconds — most jobs done in a single visit.
      </motion.p>

      <motion.div variants={item} className="flex flex-wrap items-center gap-3">
        <Button href="#quote" variant="volt" size="lg">
          Get My Free Quote
        </Button>
        <Button href="#results" variant="ghost" size="lg">
          See the Results
        </Button>
      </motion.div>

      <motion.div
        variants={item}
        className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-sm text-steel"
      >
        {trust.map((label, i) => (
          <span key={label} className="flex items-center gap-3">
            {i > 0 && <span className="text-volt">•</span>}
            <span className="flex items-center gap-1.5">
              {i === 0 && (
                <Star size={15} weight="fill" className="text-volt" />
              )}
              {label}
            </span>
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
