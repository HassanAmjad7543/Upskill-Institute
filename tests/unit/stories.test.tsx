import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { cardPosition, cardTransform, rotate } from "@/components/sections/stories/stagger";
import { StoriesSection } from "@/components/sections/stories/StoriesSection";
import { stories } from "@/content/stories";

describe("stagger helpers", () => {
  it("puts the middle card at position 0", () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7].map((i) => cardPosition(i, 8))).toEqual([-4, -3, -2, -1, 0, 1, 2, 3]);
    expect(cardPosition(3, 7)).toBe(-1);
  });

  it("rotates both ways and wraps", () => {
    expect(rotate([1, 2, 3, 4], 1)).toEqual([2, 3, 4, 1]);
    expect(rotate([1, 2, 3, 4], -1)).toEqual([4, 1, 2, 3]);
    expect(rotate([1, 2, 3, 4], 5)).toEqual([2, 3, 4, 1]);
    expect(rotate([], 2)).toEqual([]);
  });

  it("lifts the centre card and tilts the others", () => {
    expect(cardTransform(0, 300)).toContain("translateY(-65px) rotate(0deg)");
    expect(cardTransform(1, 300)).toContain("translateX(200px) translateY(15px) rotate(2.5deg)");
    expect(cardTransform(-2, 300)).toContain("rotate(-2.5deg)");
  });
});

describe("stories section", () => {
  it("moves the next story to the centre", () => {
    render(<StoriesSection />);
    expect(screen.getAllByRole("figure")).toHaveLength(stories.length);
    const centre = () => document.querySelector(".sto-card.is-center .sto-by")?.textContent;
    const before = centre();
    expect(before).toContain(stories[4].by);
    fireEvent.click(screen.getByRole("button", { name: "Next story" }));
    expect(centre()).toContain(stories[5].by);
    fireEvent.click(screen.getByRole("button", { name: "Previous story" }));
    expect(centre()).toBe(before);
    expect(screen.getAllByRole("figure")).toHaveLength(stories.length);
  });

  it("moves one story on a sideways swipe and ignores small drags", () => {
    render(<StoriesSection />);
    const region = document.querySelector<HTMLElement>(".sto-scope")!;
    const centre = () => document.querySelector(".sto-card.is-center .sto-by")?.textContent;
    const swipe = (from: number, to: number) => {
      fireEvent.touchStart(region, { touches: [{ clientX: from }] });
      fireEvent.touchEnd(region, { changedTouches: [{ clientX: to }] });
    };
    const before = centre();
    swipe(200, 180);
    expect(centre()).toBe(before);
    swipe(300, 100);
    expect(centre()).toContain(stories[5].by);
    swipe(100, 300);
    expect(centre()).toBe(before);
  });
});
