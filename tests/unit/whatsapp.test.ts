import { describe, expect, it } from "vitest";
import { whatsappLink } from "@/lib/whatsapp";

describe("whatsappLink", () => {
  it("keeps only the digits of the number", () => {
    expect(whatsappLink("+971 54 523 3740")).toBe("https://wa.me/971545233740");
  });

  it("URL-encodes the message", () => {
    expect(whatsappLink("+971545233740", "Hi, pastry & coffee?")).toBe(
      "https://wa.me/971545233740?text=Hi%2C%20pastry%20%26%20coffee%3F",
    );
  });

  it("leaves out an empty message", () => {
    expect(whatsappLink("+971545233740", "   ")).toBe("https://wa.me/971545233740");
  });

  it("cannot be pointed at another host by the message", () => {
    const url = new URL(whatsappLink("+971545233740", "@evil.com/x"));
    expect(url.host).toBe("wa.me");
    expect(url.pathname).toBe("/971545233740");
  });

  it("rejects numbers that are too short or too long", () => {
    expect(() => whatsappLink("123")).toThrow();
    expect(() => whatsappLink("1".repeat(16))).toThrow();
  });
});
