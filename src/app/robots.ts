import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/travel/routes";
// Entire local demo stays unindexed. Commercial launch requires explicit review.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
    sitemap: new URL("/sitemap.xml", siteOrigin()).href,
  };
}
