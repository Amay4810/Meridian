import { getStoredMarketData } from "@/lib/content";
import { getPublicSiteConfig } from "@/lib/env";
import type { MarketDataEntry } from "@/content/schemas";

export interface MarketDataResult {
  connected: boolean;
  isSampleData: boolean;
  providerName: string;
  entries: MarketDataEntry[];
  lastCheckedAt: string;
  notice?: string;
}

export interface MarketDataProvider {
  readonly name: string;
  getBenchmarks(): Promise<MarketDataResult>;
}

/**
 * Default safe provider when no licensed market data API is connected.
 * Returns zero fabricated values.
 */
class UnconfiguredMarketDataProvider implements MarketDataProvider {
  readonly name = "none";

  async getBenchmarks(): Promise<MarketDataResult> {
    const stored = getStoredMarketData();
    if (stored.length > 0) {
      return {
        connected: true,
        isSampleData: false,
        providerName: "cms-verified",
        entries: stored,
        lastCheckedAt: new Date().toISOString(),
      };
    }

    return {
      connected: false,
      isSampleData: false,
      providerName: this.name,
      entries: [],
      lastCheckedAt: new Date().toISOString(),
      notice:
        "No licensed market-data provider is currently connected. Market references will appear here once provider rights and feeds are approved.",
    };
  }
}

/**
 * Development-only sample fixture provider.
 * Strictly gated behind NEXT_PUBLIC_ENABLE_SAMPLE_MARKET_DATA=true and
 * always watermarked as "SAMPLE DATA". Values are explicitly synthetic
 * layout fixtures, not market quotes.
 */
class SampleFixtureMarketDataProvider implements MarketDataProvider {
  readonly name = "dev-sample-fixtures";

  async getBenchmarks(): Promise<MarketDataResult> {
    const sampleDate = "2026-12-01T09:00:00Z";
    const entries: MarketDataEntry[] = [
      {
        id: "sample-sulphur",
        benchmark: "Sample Reference — Granular Sulphur",
        product: "Granular Sulphur",
        sector: "Fertilisers",
        region: "Middle East",
        value: 100.0,
        change: 0.0,
        unit: "MT",
        currency: "USD",
        deliveryBasis: "FOB (Illustrative)",
        source: "SAMPLE FIXTURE",
        timestamp: sampleDate,
        timezone: "UTC",
        delayStatus: "indicative",
        methodologyUrl: "/market-indices-insights#governance",
        isSample: true,
      },
      {
        id: "sample-urea",
        benchmark: "Sample Reference — Urea 46%",
        product: "Urea 46%",
        sector: "Fertilisers",
        region: "Middle East",
        value: 200.0,
        change: 1.2,
        unit: "MT",
        currency: "USD",
        deliveryBasis: "FOB (Illustrative)",
        source: "SAMPLE FIXTURE",
        timestamp: sampleDate,
        timezone: "UTC",
        delayStatus: "delayed",
        methodologyUrl: "/market-indices-insights#governance",
        isSample: true,
      },
      {
        id: "sample-copper",
        benchmark: "Sample Reference — Copper Cathode",
        product: "Copper Cathodes",
        sector: "Metals & Minerals",
        region: "Europe",
        value: 300.0,
        change: -0.4,
        unit: "MT",
        currency: "USD",
        deliveryBasis: "Spot Reference (Illustrative)",
        source: "SAMPLE FIXTURE",
        timestamp: sampleDate,
        timezone: "UTC",
        delayStatus: "delayed",
        methodologyUrl: "/market-indices-insights#governance",
        isSample: true,
      },
      {
        id: "sample-wheat",
        benchmark: "Sample Reference — Milling Wheat",
        product: "Wheat",
        sector: "Agriculture",
        region: "Europe",
        value: 150.0,
        change: 0.8,
        unit: "MT",
        currency: "USD",
        deliveryBasis: "FOB (Illustrative)",
        source: "SAMPLE FIXTURE",
        timestamp: sampleDate,
        timezone: "UTC",
        delayStatus: "indicative",
        methodologyUrl: "/market-indices-insights#governance",
        isSample: true,
      },
    ];

    return {
      connected: true,
      isSampleData: true,
      providerName: this.name,
      entries,
      lastCheckedAt: sampleDate,
      notice:
        "SAMPLE DATA — Development layout fixtures only. Not actual market prices, quotes, or offers.",
    };
  }
}

export function getMarketDataProvider(): MarketDataProvider {
  const { enableSampleMarketData } = getPublicSiteConfig();
  if (enableSampleMarketData && process.env.NODE_ENV !== "production") {
    return new SampleFixtureMarketDataProvider();
  }
  return new UnconfiguredMarketDataProvider();
}
