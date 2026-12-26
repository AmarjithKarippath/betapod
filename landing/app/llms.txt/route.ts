// /llms.txt — a plain-text map of the site for LLM crawlers (llmstxt.org).
import { posts } from "../blog/posts";
import { APP_URL, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# BetaPod

> BetaPod is a free marketplace where indie Android developers swap closed testing with each other to meet Google Play's requirement of 12 opted-in testers for 14 consecutive days before a new personal developer account can publish to production.

- Free, no waitlist, no paid test farms.
- Developers list their app, test other developers' apps, and get real testers in return.
- Website: ${SITE_URL}
- App (sign up, list an app, find apps to test): ${APP_URL}

## Pages

- [Home](${SITE_URL}): What BetaPod is and how the tester exchange works
- [Blog](${SITE_URL}/blog): Guides on Google Play closed testing and the 12-tester rule
- [Sign up](${APP_URL}/register): Create a free account and list an app for testing

## Guides

${posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join("\n")}

## Optional

- [Privacy policy](${SITE_URL}/privacy)
- [Terms of service](${SITE_URL}/terms)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
