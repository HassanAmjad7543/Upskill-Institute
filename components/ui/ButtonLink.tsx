import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "gold" | "burgundy" | "outline";

const VARIANTS: Record<Variant, string> = {
  gold: "bg-gold text-burgundy",
  burgundy: "bg-burgundy text-ivory",
  outline: "border border-burgundy text-burgundy",
};

type Props = {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  /** Opens in a new tab (for WhatsApp and other external links). */
  external?: boolean;
};

/** The canvas button: square-ish, bold, small caps spacing. Hover lifts it slightly. */
export function ButtonLink({ href, variant = "burgundy", className, children, external }: Props) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[2px] px-6 text-sm leading-none font-bold tracking-[0.04em] no-underline",
    "transition-transform duration-300 ease-(--ease-pop) hover:-translate-y-0.5",
    VARIANTS[variant],
    className,
  );
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
