/**
 * How much motion the device gets.
 * - full: every animation, smooth scroll, WebGL and Lottie.
 * - lite: low-end device or Save-Data: no smooth scroll, no WebGL, CSS/SVG instead of Lottie.
 * - none: the visitor asked for reduced motion: content only, nothing moves.
 */
export type MotionTier = "full" | "lite" | "none";

export type MotionSignals = {
  reducedMotion: boolean;
  saveData?: boolean;
  /** navigator.deviceMemory in GB, when the browser exposes it. */
  deviceMemory?: number;
  /** navigator.hardwareConcurrency, when the browser exposes it. */
  cores?: number;
};

export const LOW_MEMORY_GB = 4;
export const LOW_CORES = 4;

export function computeMotionTier(s: MotionSignals): MotionTier {
  if (s.reducedMotion) return "none";
  if (s.saveData) return "lite";
  if (typeof s.deviceMemory === "number" && s.deviceMemory <= LOW_MEMORY_GB) return "lite";
  if (typeof s.cores === "number" && s.cores > 0 && s.cores <= LOW_CORES) return "lite";
  return "full";
}

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/** Reads the signals from the browser. Call only on the client. */
export function readMotionSignals(): MotionSignals {
  const nav = navigator as NavigatorWithHints;
  return {
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    saveData: nav.connection?.saveData === true,
    deviceMemory: nav.deviceMemory,
    cores: nav.hardwareConcurrency,
  };
}
