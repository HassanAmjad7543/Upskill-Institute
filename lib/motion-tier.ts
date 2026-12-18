/**
 * How much motion the page gets.
 * - full: every animation, smooth scroll, WebGL and Lottie, on every device.
 * - none: the visitor turned on "reduce motion" in their system settings: content only, nothing moves.
 */
export type MotionTier = "full" | "none";

export type MotionSignals = {
  reducedMotion: boolean;
};

export function computeMotionTier(s: MotionSignals): MotionTier {
  return s.reducedMotion ? "none" : "full";
}

/** Reads the signals from the browser. Call only on the client. */
export function readMotionSignals(): MotionSignals {
  return { reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches };
}
