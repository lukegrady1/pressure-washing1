import { Container } from "@/components/ui/Section";
import { Counter } from "./Counter";
import type { ReactNode } from "react";

type Stat = {
  numeral: ReactNode;
  label: string;
};

const stats: Stat[] = [
  {
    numeral: <Counter to={300} suffix="+" />,
    label: "Homes & driveways cleaned",
  },
  {
    numeral: <Counter to={4.9} decimals={1} suffix="★" />,
    label: "Average Google rating",
  },
  { numeral: <Counter to={1} suffix=" Day" />, label: "Most jobs, start to finish" },
];

export function StatBand() {
  return (
    <section className="bg-coal-800 py-14 md:py-16" aria-label="By the numbers">
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-start gap-1">
              <span className="font-display uppercase text-volt text-[clamp(2.5rem,5vw,4rem)]">
                {s.numeral}
              </span>
              <span className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-steel">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
