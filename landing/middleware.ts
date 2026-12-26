import { NextResponse, type NextRequest } from "next/server";

// Canonical host for every hostname this Worker is attached to (see
// wrangler.jsonc). Plain-HTTP requests and www hosts are sent to the canonical
// https URL in a single 301 hop, so Google never sees an http:// duplicate or
// a redirect chain. Other hosts (localhost, *.workers.dev) are left alone.
const CANONICAL_HOST: Record<string, string> = {
  "betapod.io": "betapod.io",
  "www.betapod.io": "betapod.io",
  "www.app.betapod.io": "app.betapod.io",
};

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? req.nextUrl.hostname).split(":")[0].toLowerCase();
  const target = CANONICAL_HOST[host];
  if (!target) return NextResponse.next();

  const proto =
    req.headers.get("x-forwarded-proto")?.split(",")[0].trim() ??
    req.nextUrl.protocol.replace(":", "");
  if (proto === "https" && host === target) return NextResponse.next();

  const url = new URL(req.nextUrl.pathname + req.nextUrl.search, `https://${target}`);
  return NextResponse.redirect(url, 301);
}

export const config = {
  // Everything except Next's own static chunks.
  matcher: "/((?!_next/static|_next/image).*)",
};
