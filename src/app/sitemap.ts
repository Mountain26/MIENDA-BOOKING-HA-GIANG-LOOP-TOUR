import type { MetadataRoute } from "next";
import { allRoutePaths, siteOrigin } from "@/lib/travel/routes";
import { withBasePath } from "@/lib/site-path";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutePaths()
    .filter((p) => !p.includes("demo-admin") && !p.includes("booking-lookup"))
    .map((p) => ({
      url: new URL(withBasePath(p), siteOrigin()).href,
      changeFrequency: "monthly" as const,
      priority: p === "/" || p === "/en" ? 1 : 0.6,
    }));
}
