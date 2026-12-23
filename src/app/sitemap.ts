import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  // Keep sitemap empty during Coming Soon / noindex phase
  return [];
}
