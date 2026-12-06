import type { MetadataRoute } from "next";
import { CATEGORIES, SANDWICHES } from "@/lib/data";
import { SITE_URL, LAST_UPDATED_ISO } from "@/lib/site";

// lastmod is the real verification date (2026-12-06), never the build time.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "/",
    "/menu",
    "/menu/calories",
    "/menu/nutrition",
    "/menu/breads",
    "/deals",
    "/about",
    "/privacy-policy",
    "/terms",
    "/contact",
    "/disclaimer",
  ];
  return [
    ...staticPages.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: LAST_UPDATED_ISO,
    })),
    ...CATEGORIES.map((c) => ({
      url: `${SITE_URL}/menu/${c.slug}`,
      lastModified: LAST_UPDATED_ISO,
    })),
    ...SANDWICHES.map((s) => ({
      url: `${SITE_URL}/menu/sandwiches/${s.slug}`,
      lastModified: LAST_UPDATED_ISO,
    })),
  ];
}
