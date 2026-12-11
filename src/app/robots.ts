import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/travel/routes";
import { withBasePath } from "@/lib/site-path";
export const dynamic = "force-static";
// Entire local demo stays unindexed. Commercial launch requires explicit review.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
    sitemap: new URL(withBasePath("/sitemap.xml"), siteOrigin()).href,
  };
}
