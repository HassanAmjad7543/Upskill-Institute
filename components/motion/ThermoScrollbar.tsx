"use client";

import { useEffect, useRef } from "react";
import "./thermo-scrollbar.css";

/**
 * Oven-thermometer scrollbar (mouse pointers only; the browser's own bar is hidden in globals.css):
 * the tube fills with gold as the page scrolls; press or drag along it to move through the page.
 * Wheel, keys and touch scroll as usual, so the bar is decorative for screen readers.
 */
export function ThermoScrollbar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    const max = () => document.documentElement.scrollHeight - window.innerHeight;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const m = max();
      bar.style.setProperty("--p", String(m > 0 ? Math.min(1, window.scrollY / m) : 0));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const jump = (e: PointerEvent) => {
      const r = bar.getBoundingClientRect();
      const f = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      window.scrollTo({ top: f * max(), behavior: "instant" });
    };
    const down = (e: PointerEvent) => {
      bar.setPointerCapture(e.pointerId);
      jump(e);
    };
    const move = (e: PointerEvent) => {
      if (bar.hasPointerCapture(e.pointerId)) jump(e);
    };

    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    bar.addEventListener("pointerdown", down);
    bar.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      bar.removeEventListener("pointerdown", down);
      bar.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={ref} className="thermo" data-thermo aria-hidden="true">
      <span className="thermo-fill" />
      <span className="thermo-bulb" />
    </div>
  );
}
