import { describe, expect, it } from "vitest";
import { splitAbout } from "@/components/sections/about/split-chars";
import { about } from "@/content/home";

describe("splitAbout", () => {
  const words = splitAbout(about.text, about.emphasis);
  const chars = words.flatMap((w) => w.chars);

  it("keeps every non-space character, in order", () => {
    expect(chars.map((c) => c.ch).join("")).toBe(about.text.replace(/ /g, ""));
  });

  it("starts at 0 and ends at the last fill point, never going backwards", () => {
    expect(chars[0].p).toBe(0);
    expect(chars.at(-1)!.p).toBeCloseTo(82.6, 1);
    for (let i = 1; i < chars.length; i++) expect(chars[i].p).toBeGreaterThanOrEqual(chars[i - 1].p);
  });

  it("tilts each letter by at most 4 degrees, the same way every time", () => {
    for (const c of chars) expect(Math.abs(c.r)).toBeLessThanOrEqual(4);
    expect(splitAbout(about.text, about.emphasis)).toEqual(words);
  });

  it("marks exactly the emphasised words as italic", () => {
    const em = words.filter((w) => w.em).map((w) => w.chars.map((c) => c.ch).join(""));
    expect(em.join(" ")).toBe(about.emphasis);
  });
});
