import { describe, expect, it } from "vitest";
import { getSiteUrl } from "@/lib/site-url";

describe("getSiteUrl", () => {
  it("falls back to localhost when unset", () => {
    expect(getSiteUrl(undefined)).toBe("http://localhost:3000");
  });

  it("returns the origin without a trailing slash or path", () => {
    expect(getSiteUrl("https://example.com/some/path/")).toBe("https://example.com");
  });

  it("falls back on an invalid or non-http URL", () => {
    expect(getSiteUrl("not a url")).toBe("http://localhost:3000");
    expect(getSiteUrl("javascript:alert(1)")).toBe("http://localhost:3000");
  });
});
