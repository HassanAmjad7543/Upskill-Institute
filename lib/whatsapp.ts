/**
 * Builds a wa.me link. Only digits of the number are kept, and the message is URL-encoded,
 * so user text can never change the link's host or path.
 */
export function whatsappLink(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) {
    throw new Error("whatsappLink: phone must have 8 to 15 digits");
  }
  const base = `https://wa.me/${digits}`;
  const text = message?.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
