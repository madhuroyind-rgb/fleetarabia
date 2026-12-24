import type { MetadataRoute } from "next";
import { SITE_URL, SITE_ROUTES } from "@/lib/site";

// lastModified comes from each route's hand-kept `updated` date in lib/site.ts, never the build
// time: the build time is not when a page changed, and search engines learn to ignore it.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = SITE_ROUTES.filter(
    (route) => route.path !== "/privacy" && route.path !== "/terms" && route.path !== "/sitemap"
  ).map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: route.updated,
    changeFrequency: (route.path === "/" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: route.path === "/" ? 1 : 0.7,
  }));

  return pages;
}
