import { clsx } from "@/lib/clsx";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "volt" | "ghost" | "outline-volt";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[4px] font-sans font-bold uppercase tracking-[0.04em] leading-none transition-colors duration-150 select-none";

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-[0.8125rem]",
  lg: "px-7 py-4 text-sm",
};

const variants: Record<Variant, string> = {
  volt: "bg-volt text-coal hover:bg-volt-dim",
  ghost:
    "bg-transparent text-white border border-white/70 hover:border-white hover:bg-white/5",
  "outline-volt":
    "bg-transparent text-volt border border-volt hover:bg-volt hover:text-coal",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type AnchorProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "children"> & {
    href: string;
  };

type ButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

export function Button(props: AnchorProps | ButtonProps) {
  const { variant = "volt", size = "md", className, children } = props;
  const cls = clsx(base, sizes[size], variants[variant], className);

  if ("href" in props && props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, children: _ch, ...rest } =
      props;
    void _v;
    void _s;
    void _c;
    void _ch;
    return (
      <a className={cls} {...rest}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } =
    props as ButtonProps;
  void _v;
  void _s;
  void _c;
  void _ch;
  void _h;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
