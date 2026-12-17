import { describe, expect, it } from "vitest";
import { cn } from "@/lib/cn";

describe("cn", () => {
  it("joins classes and drops falsy ones", () => {
    expect(cn("a", false, undefined, "c")).toBe("a c");
  });

  it("lets a later Tailwind class win", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
});
