const FALLBACK = "http://localhost:3000";

/** The public site URL from NEXT_PUBLIC_SITE_URL, as an origin without a trailing slash. */
export function getSiteUrl(value: string | undefined = process.env.NEXT_PUBLIC_SITE_URL): string {
  if (!value) return FALLBACK;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return FALLBACK;
    return url.origin;
  } catch {
    return FALLBACK;
  }
}
