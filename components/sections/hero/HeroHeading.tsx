"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useMotionTier } from "@/hooks/useMotionTier";

/**
 * Animates the hero heading: Apple-style letters rise out of a soft blur, then the hand-drawn icons
 * pop in with an overshoot and their dotted trails wipe in. "none" shows everything at once.
 */
export function HeroHeading({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const tier = useMotionTier();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || tier === "none") return;
      const split = SplitText.create(el, { type: "words,chars" });
      const icons = el.querySelectorAll("[data-hero-ico]");
      const trails = el.querySelectorAll("[data-hero-trail]");

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(split.chars, {
          yPercent: 70,
          opacity: 0,
          filter: "blur(8px)",
          duration: 0.9,
          stagger: 0.022,
        })
        .from(
          icons,
          { scale: 0, rotate: -40, opacity: 0, duration: 0.8, ease: "back.out(2.6)", stagger: 0.12 },
          "-=0.45",
        )
        .from(
          trails,
          { clipPath: "inset(0 100% 0 0)", opacity: 0, duration: 0.6, ease: "power2.out", stagger: 0.12 },
          "<0.2",
        );
    },
    { dependencies: [tier], scope: ref, revertOnUpdate: true },
  );

  return (
    <h1 ref={ref} id="hero-title" className={className}>
      {children}
    </h1>
  );
}
