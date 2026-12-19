const FALLBACK = "http://localhost:3000";

/**
 * The public site URL from NEXT_PUBLIC_SITE_URL, as an origin without a trailing slash. When it is unset, the
 * production domain Vercel sets at build time (VERCEL_PROJECT_PRODUCTION_URL, a bare host) is used instead.
 */
export function getSiteUrl(
  value: string | undefined = process.env.NEXT_PUBLIC_SITE_URL,
  vercelHost: string | undefined = process.env.VERCEL_PROJECT_PRODUCTION_URL,
): string {
  if (!value && vercelHost) value = `https://${vercelHost}`;
  if (!value) return FALLBACK;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return FALLBACK;
    return url.origin;
  } catch {
    return FALLBACK;
  }
}
