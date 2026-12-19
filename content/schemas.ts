import { z } from "zod";

export const VisibilityStatusSchema = z.enum(["published", "draft", "hidden"]);

export const CommodityProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  categoryId: z.enum([
    "fertilisers",
    "agriculture",
    "metals-minerals",
    "energy-petroleum",
  ]),
  shortDescription: z.string(),
  visibilityStatus: VisibilityStatusSchema.default("published"),
  note: z.string().optional(),
});

export const CommodityCategorySchema = z.object({
  id: z.enum([
    "fertilisers",
    "agriculture",
    "metals-minerals",
    "energy-petroleum",
  ]),
  slug: z.string(),
  title: z.string(),
  shortTitle: z.string(),
  description: z.string(),
  imageKey: z.string(),
  products: z.array(CommodityProductSchema),
});

export const MarketDataDelayStatusSchema = z.enum([
  "indicative",
  "delayed",
  "real-time",
]);

export const MarketDataEntrySchema = z.object({
  id: z.string(),
  benchmark: z.string(),
  product: z.string(),
  sector: z.enum([
    "Fertilisers",
    "Agriculture",
    "Metals & Minerals",
    "Energy",
  ]),
  region: z.string(),
  value: z.number(),
  change: z.number().nullable(),
  changeUnit: z.string().optional(),
  unit: z.string(),
  currency: z.string(),
  deliveryBasis: z.string(),
  source: z.string(),
  timestamp: z.string(),
  timezone: z.string(),
  delayStatus: MarketDataDelayStatusSchema,
  methodologyUrl: z.string().url().or(z.string().startsWith("/")),
  isSample: z.boolean().optional(),
});

export const NewsArticleSchema = z.object({
  id: z.string(),
  slug: z.string(),
  headline: z.string(),
  summary: z.string(),
  body: z.string(),
  category: z.string(),
  sector: z.enum([
    "Fertilisers",
    "Agriculture",
    "Metals & Minerals",
    "Energy",
    "Cross-Sector",
  ]),
  region: z.string(),
  publisher: z.string(),
  sourceUrl: z.string().url().optional(),
  author: z.string().optional(),
  publishedAt: z.string(),
  updatedAt: z.string().optional(),
  tags: z.array(z.string()),
  imageKey: z.string().optional(),
  imageCredit: z.string().optional(),
  sourceNotes: z.string().optional(),
  canonicalUrl: z.string().url().optional(),
  status: VisibilityStatusSchema.default("published"),
});

export const MeridianInsightSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  body: z.string(),
  editor: z.string().optional(),
  publishedAt: z.string(),
  updatedAt: z.string().optional(),
  periodCovered: z.string(),
  commodityTags: z.array(z.string()),
  references: z.array(
    z.object({
      label: z.string(),
      url: z.string().url().optional(),
    })
  ),
  sourceNotes: z.string().optional(),
  status: VisibilityStatusSchema.default("published"),
});

export const ImageAssetSchema = z.object({
  key: z.string(),
  filename: z.string(),
  path: z.string(),
  intendedUse: z.string(),
  alt: z.string(),
  aspectRatio: z.string(),
  status: z.literal("replace with licensed photo"),
  notes: z.string(),
});

export const RegionMarkerSchema = z.object({
  id: z.string(),
  name: z.string(),
  kind: z.enum(["hq", "region"]),
  verified: z.boolean(),
  coordinates: z.tuple([z.number(), z.number()]).optional(),
  countryIsoNumeric: z.array(z.string()).optional(),
  summary: z.string(),
});

export const StaticPageSeoSchema = z.object({
  route: z.string(),
  navLabel: z.string(),
  title: z.string(),
  description: z.string(),
  noindex: z.boolean().optional(),
});

export type CommodityProduct = z.infer<typeof CommodityProductSchema>;
export type CommodityCategory = z.infer<typeof CommodityCategorySchema>;
export type MarketDataEntry = z.infer<typeof MarketDataEntrySchema>;
export type NewsArticle = z.infer<typeof NewsArticleSchema>;
export type MeridianInsight = z.infer<typeof MeridianInsightSchema>;
export type ImageAsset = z.infer<typeof ImageAssetSchema>;
export type RegionMarker = z.infer<typeof RegionMarkerSchema>;
export type StaticPageSeo = z.infer<typeof StaticPageSeoSchema>;
