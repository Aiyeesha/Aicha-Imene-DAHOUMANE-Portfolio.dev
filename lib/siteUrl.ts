// Canonical site URL: NEXT_PUBLIC_SITE_URL first, then VERCEL_URL in
// production, then localhost in development. Trailing slashes are removed:
// callers append paths that start with "/".
export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  if (process.env.VERCEL_ENV === "production" && process.env.VERCEL_URL)
    return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}
