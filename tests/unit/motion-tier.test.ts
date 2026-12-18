import { describe, expect, it } from "vitest";
import { computeMotionTier } from "@/lib/motion-tier";

describe("computeMotionTier", () => {
  it("returns none when the visitor prefers reduced motion", () => {
    expect(computeMotionTier({ reducedMotion: true })).toBe("none");
  });

  it("returns full otherwise, on every device", () => {
    expect(computeMotionTier({ reducedMotion: false })).toBe("full");
  });
});
