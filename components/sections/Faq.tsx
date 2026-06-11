"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const faqs = [
  {
    q: "How much does pressure washing cost?",
    a: "Most residential jobs fall between $200 and $600 depending on square footage and how much buildup there is. Text us a photo and we'll send a firm, no-obligation quote within the hour — no surprise charges on the day.",
  },
  {
    q: "Will it damage my siding or plants?",
    a: "No. We soft-wash siding with low pressure and the right detergents, and we pre-wet and rinse surrounding plants. We match the method to the surface so nothing gets blasted that shouldn't be.",
  },
  {
    q: "How long does a typical job take?",
    a: "Most driveways and single-story homes are done in a few hours, and the large majority of jobs are finished in a single visit the same day.",
  },
  {
    q: "Do I need to be home?",
    a: "Not necessarily. As long as we have access to the areas being cleaned and an outdoor water spigot, many customers leave us to it and come home to a finished job.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes — we're fully licensed and insured, and we're happy to share a certificate of insurance before we start.",
  },
];

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const id = useId();
  const panelId = `${id}-panel`;
  const btnId = `${id}-btn`;

  return (
    <div className="border-b border-coal-700">
      <h3>
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 py-5 text-left font-sans text-[1.0625rem] font-semibold text-white"
        >
          {q}
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="shrink-0 text-volt"
          >
            <Plus size={22} weight="bold" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-prose pb-5 font-sans text-[1.0625rem] leading-[1.65] text-steel">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  return (
    <Section tone="coal-800" labelledBy="faq-heading">
      <SectionHeading eyebrow="No Runaround" id="faq-heading">
        Straight Answers.
      </SectionHeading>
      <div className="mt-10 max-w-3xl">
        {faqs.map((f) => (
          <Item key={f.q} {...f} />
        ))}
      </div>
    </Section>
  );
}
