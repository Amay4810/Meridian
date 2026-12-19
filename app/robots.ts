import type { MetadataRoute } from "next";
import { getPublicSiteConfig } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  const { siteUrl } = getPublicSiteConfig();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/privacy-policy", "/terms-of-use"],
    },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
