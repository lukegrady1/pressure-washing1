import { clsx } from "@/lib/clsx";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  children: ReactNode; // the H2 text
  align?: "left" | "center";
  className?: string;
  id?: string;
};

// Eyebrow + H2 + the 48px volt rule motif. Server component.
export function SectionHeading({
  eyebrow,
  children,
  align = "left",
  className,
  id,
}: Props) {
  return (
    <div
      className={clsx(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <span className="font-sans text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-volt">
        {eyebrow}
      </span>
      <h2
        id={id}
        className="font-display text-white uppercase text-[clamp(1.75rem,4vw,3rem)]"
      >
        {children}
      </h2>
      <span
        className={clsx("volt-rule mt-1", align === "center" && "mx-auto")}
        aria-hidden
      />
    </div>
  );
}
