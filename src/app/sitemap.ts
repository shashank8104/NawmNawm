import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nawmnawmfoods.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/our-story",
    "/miniposhan",
    "/ingredients",
    "/preparation-guide",
    "/our-philosophy",
    "/faqs",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/miniposhan" ? 0.9 : 0.7,
  }));
}
