import { describe, expect, it } from "vitest";
import { computeMotionTier } from "@/lib/motion-tier";

describe("computeMotionTier", () => {
  it("returns none when the visitor prefers reduced motion, whatever the device", () => {
    expect(computeMotionTier({ reducedMotion: true, deviceMemory: 16, cores: 16 })).toBe("none");
  });

  it("returns lite with Save-Data on", () => {
    expect(computeMotionTier({ reducedMotion: false, saveData: true, deviceMemory: 16, cores: 16 })).toBe(
      "lite",
    );
  });

  it("returns lite on 4 GB of memory or less", () => {
    expect(computeMotionTier({ reducedMotion: false, deviceMemory: 4, cores: 8 })).toBe("lite");
  });

  it("returns lite on 4 cores or fewer", () => {
    expect(computeMotionTier({ reducedMotion: false, deviceMemory: 8, cores: 4 })).toBe("lite");
  });

  it("returns full on a capable device", () => {
    expect(computeMotionTier({ reducedMotion: false, deviceMemory: 8, cores: 8 })).toBe("full");
  });

  it("returns full when the browser hides memory and core count", () => {
    expect(computeMotionTier({ reducedMotion: false })).toBe("full");
  });

  it("ignores a reported core count of 0", () => {
    expect(computeMotionTier({ reducedMotion: false, cores: 0 })).toBe("full");
  });
});
