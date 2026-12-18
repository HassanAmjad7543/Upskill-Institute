"use client";

import { createContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { computeMotionTier, readMotionSignals, type MotionTier } from "@/lib/motion-tier";

/** Server and first paint assume "none": nothing is hidden before the client knows the device. */
export const MotionTierContext = createContext<MotionTier>("none");

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void): () => void {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

const getSnapshot = (): MotionTier => computeMotionTier(readMotionSignals());
const getServerSnapshot = (): MotionTier => "none";

export function MotionTierProvider({ children }: { children: ReactNode }) {
  const tier = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    // The live value, not `tier`: while hydrating, `tier` is the server's "none" for one commit, and
    // writing that restarted the hero's CSS animations.
    document.documentElement.dataset.motion = getSnapshot();
  }, [tier]);

  return <MotionTierContext value={tier}>{children}</MotionTierContext>;
}
