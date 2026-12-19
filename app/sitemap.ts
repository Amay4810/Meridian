import type { MetadataRoute } from "next";
import { getPublicSiteConfig } from "@/lib/env";

const INDEXABLE_ROUTES = [
  "/",
  "/about",
  "/commodities",
  "/market-indices-insights",
  "/trading-capabilities",
  "/global-markets",
  "/compliance",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = getPublicSiteConfig();
  if (!siteUrl) {
    // Do not emit fabricated placeholder domains when SITE_URL is unconfigured
    return [];
  }

  const lastModified = new Date();
  return INDEXABLE_ROUTES.map((route) => ({
    url: `${siteUrl}${route === "/" ? "" : route}`,
    lastModified,
    changeFrequency: route === "/market-indices-insights" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/contact" ? 0.9 : 0.8,
  }));
}
