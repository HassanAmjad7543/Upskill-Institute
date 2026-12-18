"use client";

import { useEffect } from "react";
import { useMotionTier } from "@/hooks/useMotionTier";

/**
 * Marks every `[data-reveal]` element as shown once it scrolls into view; the CSS in globals.css
 * slides it in from the side named in `data-reveal` (left, right, up, down or fade).
 */
export function RevealOnScroll() {
  const tier = useMotionTier();

  useEffect(() => {
    if (tier === "none" || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.shown = "";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tier]);

  return null;
}
