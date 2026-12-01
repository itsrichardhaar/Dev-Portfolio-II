// lib/site-url.ts
// Absolute site URL for metadata, sitemap and robots. Server-only.
//
// Order: NEXT_PUBLIC_SITE_URL (set this to pin a custom domain) -> Vercel's production
// domain (provided automatically on Vercel) -> localhost for local builds.
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
);
