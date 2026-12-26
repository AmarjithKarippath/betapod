// Canonical origins, normalised so every generated URL (sitemap, robots,
// llms.txt) is https://, has no www and no trailing slash — matching what
// middleware.ts redirects to.
function canonicalOrigin(raw: string | undefined, fallback: string): string {
  const url = new URL(raw || fallback);
  if (url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
    url.protocol = "https:";
    url.hostname = url.hostname.replace(/^www\./, "");
  }
  return url.origin;
}

export const SITE_URL = canonicalOrigin(process.env.NEXT_PUBLIC_SITE_URL, "https://betapod.io");
export const APP_URL = canonicalOrigin(process.env.NEXT_PUBLIC_APP_URL, "https://app.betapod.io");

// Bump when the matching page's content actually changes, so sitemap
// <lastmod> stays truthful instead of changing on every deploy.
export const PAGE_UPDATED = {
  home: "2026-11-20",
  legal: "2026-06-06",
};
