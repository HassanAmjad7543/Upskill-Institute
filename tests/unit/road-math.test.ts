import { describe, expect, it } from "vitest";
import { drawProgress, roadFractions, stepProgress } from "@/components/sections/how-it-works/road-math";

describe("drawProgress", () => {
  it("is 0 before the start dot reaches 70% of the screen", () => {
    expect(drawProgress(1000, 800, 3000)).toBe(0);
  });
  it("is 1 once the road's bottom is above 85% of the screen", () => {
    expect(drawProgress(1000, -2000, 500)).toBe(1);
  });
  it("is between 0 and 1 in the middle", () => {
    const t = drawProgress(1000, 300, 2000);
    expect(t).toBeGreaterThan(0);
    expect(t).toBeLessThan(1);
  });
});

describe("stepProgress", () => {
  it("is 0 well before the step and 1 after it", () => {
    expect(stepProgress(0.1, 0.5)).toBe(0);
    expect(stepProgress(0.9, 0.5)).toBe(1);
  });
  it("starts a little before the road reaches the step", () => {
    expect(stepProgress(0.49, 0.5)).toBeGreaterThan(0);
  });
});

describe("roadFractions", () => {
  // A straight horizontal road from (0,0) to (300,0).
  const line = { getPointAtLength: (l: number) => ({ x: l, y: 0 }) };
  it("finds each point's place along the road", () => {
    const [a, b] = roadFractions(line, 300, [
      { x: 0, y: 10 },
      { x: 150, y: -5 },
    ]);
    expect(a).toBe(0);
    expect(b).toBeCloseTo(0.5, 2);
  });
});
