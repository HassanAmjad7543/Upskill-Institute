/** The advisor-chat enquiry: validation and the message an advisor receives. */

export type EnquiryField = "name" | "phone" | "consent";
export type Enquiry = { course: string; batch: string; name: string; phone: string };

/** Checks the contact step. `first` is the first field to fix, in form order, or null when all is well. */
export function validateEnquiry(v: { name: string; phone: string; consent: boolean }): {
  bad: Record<EnquiryField, boolean>;
  first: EnquiryField | null;
} {
  const bad = {
    name: v.name.trim().length < 2,
    phone: v.phone.replace(/\D/g, "").length < 8,
    consent: !v.consent,
  };
  const first = (["name", "phone", "consent"] as const).find((k) => bad[k]) ?? null;
  return { bad, first };
}

/** First name for the thank-you line. */
export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}

/** Plain-text enquiry, as the advisor will read it. */
export function enquiryText(e: Enquiry): string {
  return [
    "New enquiry from the website",
    `Course: ${e.course}`,
    `Batch: ${e.batch}`,
    `Name: ${e.name.trim()}`,
    `WhatsApp: ${e.phone.trim()}`,
  ].join("\n");
}
