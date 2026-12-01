import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// The site is one page; its sections are anchors, not separate URLs.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "monthly", priority: 1 }];
}
