import { clsx } from "@/lib/clsx";
import type { ReactNode } from "react";

const tones = {
  coal: "bg-coal",
  "coal-800": "bg-coal-800",
} as const;

type Props = {
  children: ReactNode;
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  /** aria-labelledby target id, for sections with a heading. */
  labelledBy?: string;
};

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("mx-auto max-w-[1320px] px-5 md:px-8", className)}>
      {children}
    </div>
  );
}

// Standard section shell: vertical rhythm + background tone.
export function Section({
  children,
  id,
  tone = "coal",
  className,
  labelledBy,
}: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={clsx("py-20 md:py-28", tones[tone], className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
