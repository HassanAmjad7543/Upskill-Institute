"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMotionTier } from "@/hooks/useMotionTier";

/**
 * Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync.
 * Off ("none") when the visitor asked for reduced motion: the browser's native scroll.
 */
export function SmoothScroll() {
  const tier = useMotionTier();

  useEffect(() => {
    if (tier !== "full") return;

    const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.1 });
    const onTick = (time: number) => lenis.raf(time * 1000);

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33); // GSAP's default
      lenis.destroy();
    };
  }, [tier]);

  return null;
}
