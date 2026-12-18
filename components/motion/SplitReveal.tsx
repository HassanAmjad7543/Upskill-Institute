"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useMotionTier } from "@/hooks/useMotionTier";

type Props = {
  as?: ElementType;
  id?: string;
  children: ReactNode;
  className?: string;
  /** What rises: single characters (headings) or whole words (longer text). */
  by?: "chars" | "words";
  delay?: number;
  /** Start when the element scrolls into view (default) or straight away. */
  onScroll?: boolean;
};

/**
 * Apple-style text reveal: each character or word rises out of a line mask with a soft fade.
 * Screen readers get the whole text (SplitText adds aria-label). On "none" nothing moves.
 */
export function SplitReveal({
  as: Tag = "div",
  id,
  children,
  className,
  by = "chars",
  delay = 0,
  onScroll = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const tier = useMotionTier();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || tier === "none") return;

      SplitText.create(el, {
        type: by === "chars" ? "lines,words,chars" : "lines,words",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(by === "chars" ? self.chars : self.words, {
            yPercent: 110,
            opacity: 0,
            filter: "blur(6px)",
            duration: 0.9,
            ease: "power3.out",
            stagger: by === "chars" ? 0.018 : 0.05,
            delay,
            scrollTrigger: onScroll ? { trigger: el, start: "top 85%", once: true } : undefined,
          });
        },
      });
    },
    { dependencies: [tier, by, delay, onScroll], scope: ref, revertOnUpdate: true },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
