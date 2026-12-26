import type { MetadataRoute } from "next";
import { posts } from "./blog/posts";
import { PAGE_UPDATED, SITE_URL } from "@/lib/site";

const newestPost = posts.reduce((d, p) => (p.date > d ? p.date : d), posts[0]?.date ?? PAGE_UPDATED.home);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: PAGE_UPDATED.home, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: newestPost, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/privacy`, lastModified: PAGE_UPDATED.legal, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: PAGE_UPDATED.legal, changeFrequency: "yearly", priority: 0.3 },
  ];
}
