"use client";

import { useContext } from "react";
import { MotionTierContext } from "@/components/motion/MotionTierProvider";
import type { MotionTier } from "@/lib/motion-tier";

/** The current motion tier: "full", or "none" when the visitor asked for reduced motion. */
export function useMotionTier(): MotionTier {
  return useContext(MotionTierContext);
}
