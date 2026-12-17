"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionTier } from "@/hooks/useMotionTier";
import { archBand } from "@/content/home";
import styles from "./arch-band.module.css";

/** Path the band and its text follow (canvas coordinates, 1440 wide). */
const CURVE = "M-40 300 C 200 170, 470 112, 720 90 C 950 70, 1180 74, 1480 104";
/** Length the running text is stretched to; two copies loop seamlessly. */
const RUN = 3407;

type State = "static" | "ready" | "in" | "done";

/**
 * Curved burgundy band. When its top reaches 85% of the screen it draws itself in from the left over
 * 1.3s and reveals the running text with it; then the text keeps sliding along the curve.
 * Reduced motion: drawn at once, with one still line of text.
 */
export function ArchBandSection() {
  const ref = useRef<HTMLDivElement>(null);
  const tier = useMotionTier();
  /** How far the draw-in has got; only changed by the observer and the transition end. */
  const [phase, setPhase] = useState<"idle" | "in" | "done">("idle");
  const state: State = tier === "none" ? "static" : phase === "idle" ? "ready" : phase;

  useEffect(() => {
    const el = ref.current;
    if (!el || state !== "ready") return;
    let timer = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        timer = window.setTimeout(() => setPhase("in"), window.innerWidth < 991 ? 300 : 0);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [state]);

  const masked = state === "ready" || state === "in";

  return (
    <div id="arch-band" ref={ref} className={styles.wrap} data-state={state}>
      <div className={styles.band}>
        <svg role="img" aria-label={archBand.label} viewBox="0 0 1440 370">
          <defs>
            <path id="arch-band-curve" d={CURVE} />
            <mask id="arch-band-mask" maskUnits="userSpaceOnUse" x="-400" y="-300" width="2400" height="1000">
              <path
                className={styles.draw}
                d={CURVE}
                pathLength={1}
                fill="none"
                stroke="#fff"
                strokeWidth="160"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
          </defs>
          <path
            className={styles.draw}
            d={CURVE}
            pathLength={1}
            fill="none"
            stroke="var(--color-burgundy)"
            strokeWidth="154"
            strokeLinecap="round"
            strokeLinejoin="round"
            onTransitionEnd={() => setPhase((p) => (p === "in" ? "done" : p))}
          />
          <g mask={masked ? "url(#arch-band-mask)" : undefined}>
            <g className={styles.run} aria-hidden="true">
              {[0, RUN].map((start) => (
                <text key={start} className={styles.text} fill="var(--color-ivory)">
                  <textPath
                    href="#arch-band-curve"
                    startOffset={start}
                    textLength={RUN}
                    lengthAdjust="spacing"
                    dominantBaseline="central"
                  >
                    {archBand.before}
                    <tspan fill="var(--color-gold)" fontStyle="italic">
                      {archBand.highlight}
                    </tspan>
                    {archBand.after}
                    <animate
                      attributeName="startOffset"
                      from={start}
                      to={start - RUN}
                      dur="45s"
                      repeatCount="indefinite"
                    />
                  </textPath>
                </text>
              ))}
            </g>
            <g className={styles.still} aria-hidden="true">
              <text className={styles.text} fill="var(--color-ivory)">
                <textPath
                  href="#arch-band-curve"
                  startOffset="50%"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  <tspan fill="var(--color-gold)" fontStyle="italic">
                    {archBand.highlight}
                  </tspan>
                </textPath>
              </text>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
