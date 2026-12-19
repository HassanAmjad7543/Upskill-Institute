import { describe, expect, it } from "vitest";
import { getSiteUrl } from "@/lib/site-url";

describe("getSiteUrl", () => {
  it("falls back to localhost when unset", () => {
    expect(getSiteUrl(undefined)).toBe("http://localhost:3000");
  });

  it("returns the origin without a trailing slash or path", () => {
    expect(getSiteUrl("https://example.com/some/path/")).toBe("https://example.com");
  });

  // Regression: production had no NEXT_PUBLIC_SITE_URL, so the sitemap, robots and og:image said localhost.
  it("uses Vercel's production domain when NEXT_PUBLIC_SITE_URL is unset", () => {
    expect(getSiteUrl(undefined, "upskill-institute.vercel.app")).toBe(
      "https://upskill-institute.vercel.app",
    );
    expect(getSiteUrl("https://example.com", "upskill-institute.vercel.app")).toBe("https://example.com");
  });

  it("falls back on an invalid or non-http URL", () => {
    expect(getSiteUrl("not a url")).toBe("http://localhost:3000");
    expect(getSiteUrl("javascript:alert(1)")).toBe("http://localhost:3000");
  });
});
