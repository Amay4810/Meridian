import type { Metadata } from "next";
import { Newspaper, FileText, ShieldAlert } from "lucide-react";
import {
  getImageByKey,
  getPageSeo,
  getPublishedInsights,
  getPublishedNews,
  getSiteCopy,
} from "@/lib/content";
import { getPublicSiteConfig } from "@/lib/env";
import { getMarketDataProvider } from "@/lib/market-data/provider";
import { PageBanner } from "@/components/layout/PageBanner";
import { NextPageBanner } from "@/components/layout/NextPageBanner";
import { MarketDashboard } from "@/components/features/MarketDashboard";
import { Reveal } from "@/lib/motion";
import { formatDisplayDate } from "@/lib/utils";

const seo = getPageSeo("/market-indices-insights");
const { siteUrl, enableWeeklyBriefSignup } = getPublicSiteConfig();

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  ...(siteUrl ? { alternates: { canonical: "/market-indices-insights" } } : {}),
};

export default async function MarketIndicesInsightsPage() {
  const copy = getSiteCopy();
  const bannerImage = getImageByKey("sector-agriculture");
  const marketResult = await getMarketDataProvider().getBenchmarks();
  const news = getPublishedNews();
  const insights = getPublishedInsights();

  return (
    <div>
      <PageBanner
        breadcrumb="Market Indices & Insights"
        eyebrow="Market Intelligence"
        title={copy.marketInsights.title}
        strapline={copy.marketInsights.strapline}
        image={bannerImage}
        compact
      />

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Intro */}
          <Reveal className="max-w-3xl">
            <p className="text-[18px] leading-[1.68] text-[#4A5668]">
              {copy.marketInsights.intro}
            </p>
          </Reveal>

          {/* Market Data Dashboard */}
          <div className="space-y-6">
            <Reveal className="max-w-3xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0B1730]">
                {copy.marketInsights.indexHeading}
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#4A5668]">
                {copy.marketInsights.indexDescription}
              </p>
            </Reveal>

            <MarketDashboard
              result={marketResult}
              cardLabels={copy.marketInsights.cardLabels}
            />
          </div>

          {/* Latest Market News */}
          <div id="news" className="space-y-6 pt-8 border-t border-[#E2E6EC]">
            <Reveal className="max-w-3xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0B1730]">
                {copy.marketInsights.newsHeading}
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#4A5668]">
                {copy.marketInsights.newsDescription}
              </p>
            </Reveal>

            {news.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {news.map((article) => (
                  <article
                    key={article.id}
                    id={article.slug}
                    className="card-surface rounded-[24px] p-7 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#3C5068]">
                        <span className="rounded-full bg-[#EEF1F5] px-2.5 py-0.5 font-medium">
                          {article.category}
                        </span>
                        <time dateTime={article.publishedAt}>
                          {formatDisplayDate(article.publishedAt)}
                        </time>
                      </div>
                      <h3 className="font-display text-xl font-medium text-[#0B1730]">
                        {article.headline}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4A5668]">
                        {article.summary}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E2E6EC] space-y-2 text-xs text-[#4A5668]">
                      <div className="flex items-center justify-between gap-3">
                        <span>Source: {article.publisher}</span>
                        {article.sourceUrl && (
                          <a
                            href={article.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#2F6BDB] hover:underline"
                          >
                            Read more
                          </a>
                        )}
                      </div>
                      {article.author && <p>Author: {article.author}</p>}
                      {article.updatedAt && (
                        <p>Updated: {formatDisplayDate(article.updatedAt)}</p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[24px] border border-[#E2E6EC] bg-white p-8 flex items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF1F5] text-[#3C5068]">
                  <Newspaper className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-[#0B1730]">No published market articles yet</p>
                  <p className="text-sm text-[#4A5668] max-w-2xl">
                    Verified third-party licensed news and original Meridian reports will appear here via the CMS editorial workflow.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Meridian Commentary & Analysis */}
          <div id="commentary" className="space-y-6 pt-8 border-t border-[#E2E6EC]">
            <Reveal className="max-w-3xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0B1730]">
                {copy.marketInsights.commentaryHeading}
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#4A5668]">
                {copy.marketInsights.commentaryDescription}
              </p>
            </Reveal>

            {insights.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {insights.map((item) => (
                  <article
                    key={item.id}
                    className="card-surface rounded-[24px] p-8 space-y-4"
                  >
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C5068]">
                      Period: {item.periodCovered} · {formatDisplayDate(item.publishedAt)}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[#0B1730]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4A5668]">{item.summary}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {item.commodityTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#EEF1F5] px-3 py-1 text-xs text-[#3C5068]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[24px] border border-[#E2E6EC] bg-white p-8 flex items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF1F5] text-[#3C5068]">
                  <FileText className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-[#0B1730]">Commentary archive awaiting first approved briefing</p>
                  <p className="text-sm text-[#4A5668] max-w-2xl">
                    Original Meridian briefs distinguish reported facts from analysis and record publication date, update date, commodity tags and source notes.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Weekly Market Brief — strictly gated until legal/mailing process exists */}
          {enableWeeklyBriefSignup && (
            <div className="rounded-[24px] border border-[#E2E6EC] bg-white p-8">
              <h3 className="font-display text-xl font-medium text-[#0B1730] mb-2">
                Weekly Market Brief
              </h3>
              <p className="text-sm text-[#4A5668]">
                Connect a compliant mailing-list provider and privacy consent flow before activating public subscription capture.
              </p>
            </div>
          )}

          {/* Editorial Safeguards, Disclaimers & Data Governance */}
          <div
            id="governance"
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6"
          >
            <div className="rounded-[24px] border border-[#E2E6EC] bg-[#EEF1F5]/55 p-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#3C5068]">
                <ShieldAlert className="h-4 w-4 text-[#2F6BDB]" strokeWidth={1.7} aria-hidden="true" />
                Editorial and Data Safeguards
              </div>
              <p className="text-sm leading-relaxed text-[#4A5668]">
                {copy.marketInsights.safeguards}
              </p>
            </div>

            <div className="rounded-[24px] border border-[#E2E6EC] bg-white p-7 space-y-4">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#3C5068] mb-2">
                  Disclaimer
                </h3>
                <p className="text-sm leading-relaxed text-[#4A5668]">
                  {copy.marketInsights.disclaimer}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2E6EC]">
                <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#3C5068] mb-2">
                  Data Governance
                </h3>
                <p className="text-xs leading-relaxed text-[#4A5668]">
                  {copy.marketInsights.dataGovernance}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NextPageBanner currentHref="/market-indices-insights" />
    </div>
  );
}
