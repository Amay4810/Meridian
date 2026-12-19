import commoditiesRaw from "@/content/commodities.json";
import imagesRaw from "@/content/images.json";
import insightsRaw from "@/content/insights.json";
import marketDataRaw from "@/content/market-data.json";
import newsRaw from "@/content/news.json";
import { REGIONS, getVerifiedCountryCodes, getVerifiedRegions } from "@/content/regions";
import siteCopy from "@/content/site-copy.json";
import {
  CommodityCategorySchema,
  ImageAssetSchema,
  MarketDataEntrySchema,
  MeridianInsightSchema,
  NewsArticleSchema,
  type CommodityCategory,
  type CommodityProduct,
  type ImageAsset,
  type MarketDataEntry,
  type MeridianInsight,
  type NewsArticle,
  type StaticPageSeo,
} from "@/content/schemas";
import { z } from "zod";

/**
 * Single data-access abstraction for all site content.
 *
 * Replace the JSON imports inside these functions with headless CMS queries
 * (Sanity or Payload) without changing any page or UI component.
 */

const CommodityDataSchema = z.object({
  disclaimer: z.string(),
  intro: z.string(),
  categories: z.array(CommodityCategorySchema),
});

let cachedCommodities: z.infer<typeof CommodityDataSchema> | null = null;
let cachedImages: ImageAsset[] | null = null;

export function getSiteCopy() {
  return siteCopy;
}

export function getPageSeo(route: keyof typeof siteCopy.seo): StaticPageSeo {
  return siteCopy.seo[route];
}

export function getNextPage(currentHref: string): { label: string; href: string } | null {
  const index = siteCopy.navOrder.findIndex((item) => item.href === currentHref);
  if (index === -1 || index >= siteCopy.navOrder.length - 1) return null;
  return siteCopy.navOrder[index + 1];
}

export function getCommoditiesData() {
  if (!cachedCommodities) {
    cachedCommodities = CommodityDataSchema.parse(commoditiesRaw);
  }
  return {
    ...cachedCommodities,
    categories: cachedCommodities.categories.map((cat) => ({
      ...cat,
      products: cat.products.filter((p) => p.visibilityStatus === "published"),
    })),
  };
}

export function getCommodityCategories(): CommodityCategory[] {
  return getCommoditiesData().categories;
}

export function getAllPublishedCommodities(): Array<
  CommodityProduct & { categoryTitle: string; categorySlug: string }
> {
  return getCommodityCategories().flatMap((cat) =>
    cat.products.map((product) => ({
      ...product,
      categoryTitle: cat.title,
      categorySlug: cat.slug,
    }))
  );
}

export function getImagesInventory(): ImageAsset[] {
  if (!cachedImages) {
    cachedImages = z.array(ImageAssetSchema).parse(imagesRaw);
  }
  return cachedImages;
}

export function getImageByKey(key: string): ImageAsset {
  const found = getImagesInventory().find((img) => img.key === key);
  if (!found) {
    throw new Error(`Image asset not found in /content/images.json: ${key}`);
  }
  return found;
}

export function getPublishedNews(): NewsArticle[] {
  const parsed = z.array(NewsArticleSchema).parse(newsRaw);
  return parsed
    .filter((article) => article.status === "published")
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPublishedInsights(): MeridianInsight[] {
  const parsed = z.array(MeridianInsightSchema).parse(insightsRaw);
  return parsed
    .filter((item) => item.status === "published")
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getStoredMarketData(): MarketDataEntry[] {
  return z.array(MarketDataEntrySchema).parse(marketDataRaw);
}

export { REGIONS, getVerifiedRegions, getVerifiedCountryCodes };
