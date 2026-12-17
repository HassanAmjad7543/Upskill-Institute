import { describe, expect, it } from "vitest";
import { enquiryText, firstName, validateEnquiry } from "@/lib/enquiry";

describe("enquiry", () => {
  it("points to the first field to fix, in form order", () => {
    expect(validateEnquiry({ name: "", phone: "", consent: false }).first).toBe("name");
    expect(validateEnquiry({ name: "Aisha", phone: "123", consent: false }).first).toBe("phone");
    expect(validateEnquiry({ name: "Aisha", phone: "+971 50 123 4567", consent: false }).first).toBe(
      "consent",
    );
    const ok = validateEnquiry({ name: " Aisha Khan ", phone: "+971 50 123 4567", consent: true });
    expect(ok.first).toBeNull();
    expect(ok.bad).toEqual({ name: false, phone: false, consent: false });
  });

  it("needs at least two letters of name and eight digits of phone", () => {
    expect(validateEnquiry({ name: " A ", phone: "12345678", consent: true }).bad.name).toBe(true);
    expect(validateEnquiry({ name: "Al", phone: "1234-567", consent: true }).bad.phone).toBe(true);
  });

  it("builds the advisor's message", () => {
    const text = enquiryText({
      course: "Barista",
      batch: "Evening",
      name: " Aisha Khan ",
      phone: "+971 50 1",
    });
    expect(text.split("\n")).toEqual([
      "New enquiry from the website",
      "Course: Barista",
      "Batch: Evening",
      "Name: Aisha Khan",
      "WhatsApp: +971 50 1",
    ]);
    expect(firstName("  Aisha Khan")).toBe("Aisha");
  });
});
