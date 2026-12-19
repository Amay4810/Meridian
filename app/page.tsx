import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FileCheck2,
  Handshake,
  Newspaper,
  Scale,
  ShieldCheck,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import {
  getCommodityCategories,
  getImageByKey,
  getPublishedNews,
  getSiteCopy,
} from "@/lib/content";
import { getMarketDataProvider } from "@/lib/market-data/provider";
import {
  HeroMediaExpand,
  MagneticWrapper,
  MaskedLine,
  ParallaxImage,
  Reveal,
  ScrollFillStatement,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/lib/motion";
import { HomeSequenceSection } from "@/components/sections/HomeSequenceSection";
import { WorldMap } from "@/components/sections/WorldMap";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { NextPageBanner } from "@/components/layout/NextPageBanner";
import { formatDisplayDate } from "@/lib/utils";

const PATH_ICONS = [ShoppingCart, TrendingUp, Handshake];

const COMPLIANCE_ICONS = [ShieldCheck, FileCheck2, Scale];

export default async function HomePage() {
  const copy = getSiteCopy();
  const categories = getCommodityCategories();
  const heroImage = getImageByKey("hero-port-terminal");
  const aboutImage = getImageByKey("about-logistics");
  const shippingImage = getImageByKey("capabilities-shipping");
  const marketResult = await getMarketDataProvider().getBenchmarks();
  const latestNews = getPublishedNews().slice(0, 3);

  const heroHeader = (
    <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-8 pt-24 sm:pt-24 md:pt-28">
      <div className="max-w-[1280px] text-center sm:text-left">
        <h1 className="font-display text-[clamp(2.45rem,5.75vw,8rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#0B1730]">
          <MaskedLine mountImmediate delay={0.02}>
            Global resources.
          </MaskedLine>
          <MaskedLine mountImmediate delay={0.11}>
            Structured{" "}
            <span className="text-meridian-gradient">trade.</span>
          </MaskedLine>
          <MaskedLine mountImmediate delay={0.2}>
            Trusted execution.
          </MaskedLine>
        </h1>

        <Reveal delay={0.28} y={18} className="mt-6 md:mt-8 max-w-2xl mx-auto sm:mx-0">
          <p className="text-[16px] sm:text-[17.5px] leading-[1.6] text-[#4A5668]">
            {copy.home.heroIntro}
          </p>
        </Reveal>

        <Reveal
          delay={0.36}
          y={16}
          className="mt-7 md:mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-3.5"
        >
          <MagneticWrapper>
            <Link
              href="/commodities"
              prefetch
              className="group inline-flex items-center gap-2 rounded-full bg-[#0B1730] px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#17284A] hover:shadow-[0_14px_34px_-12px_rgba(47,107,219,0.55)]"
            >
              {copy.home.primaryCta}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </MagneticWrapper>

          <MagneticWrapper strength={0.16}>
            <Link
              href="/contact"
              prefetch
              className="inline-flex items-center gap-2 rounded-full border border-[#D4DCE8] bg-white/80 backdrop-blur-md px-7 py-3.5 text-sm font-medium text-[#0B1730] transition-all duration-300 hover:border-[#0B1730] hover:bg-white"
            >
              {copy.home.secondaryCta}
            </Link>
          </MagneticWrapper>
        </Reveal>

        {/* Revision 2 text-only trust strip — visible above the fold */}
        <Reveal delay={0.44} y={10} className="mt-7 pt-5 border-t border-[#E2E6EC]">
          <p className="text-[12px] sm:text-[12.5px] font-medium tracking-[0.02em] text-[#4A5668] leading-relaxed">
            {copy.home.trustStrip}
          </p>
        </Reveal>
      </div>
    </div>
  );

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle hero pale aurora backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[900px] -z-10 overflow-hidden"
      >
        <div className="aurora-blob-a absolute -top-32 left-[4%] h-[560px] w-[760px] rounded-full bg-[#DCE8FF]/45 blur-[130px]" />
        <div className="aurora-blob-b absolute top-12 right-[2%] h-[460px] w-[620px] rounded-full bg-[#E8EEF6]/80 blur-[120px]" />
        <div className="dot-grid-motif absolute inset-0 opacity-35" />
      </div>

      {/* 1. HERO + EXPANDING MEDIA */}
      <HeroMediaExpand
        header={heroHeader}
        media={
          <div className="relative aspect-[16/8.6] w-full">
            <Image
              src={heroImage.path}
              alt={heroImage.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1560px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F8F7F4]/25 via-transparent to-white/10"
            />
          </div>
        }
        className="pb-16 md:pb-24"
      />

      {/* 2. FOUR COMMODITY SECTOR CARDS */}
      <section className="py-20 md:py-32" aria-labelledby="sectors-heading">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16 text-center sm:text-left">
            <div className="max-w-2xl mx-auto sm:mx-0">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-3">
                Commodity Sectors
              </p>
              <h2
                id="sectors-heading"
                className="font-display text-[clamp(2rem,3.6vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0B1730]"
              >
                {copy.home.sectorsHeading}
              </h2>
            </div>
            <Link
              href="/commodities"
              className="group inline-flex items-center justify-center sm:justify-start gap-2 text-sm font-medium text-[#0B1730] hover:text-[#2F6BDB] transition-colors shrink-0"
            >
              View full commodity portfolio
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
            {categories.map((cat) => {
              const img = getImageByKey(cat.imageKey);
              return (
                <StaggerItem key={cat.id} className="h-full">
                  <SpotlightCard enableTilt className="h-full flex flex-col group">
                    <Link
                      href={`/commodities#${cat.slug}`}
                      className="flex flex-col h-full"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF1F5]">
                        <Image
                          src={img.path}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 380px"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          unoptimized={img.path.endsWith(".svg")}
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-6 lg:p-7">
                        <div className="space-y-3">
                          <h3 className="font-display text-xl lg:text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-[#0B1730]">
                            {cat.title}
                          </h3>
                          <p className="text-[14.5px] leading-relaxed text-[#4A5668]">
                            {cat.description}
                          </p>
                        </div>
                        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1730] group-hover:text-[#2F6BDB] transition-colors">
                          Explore
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. CHOOSE YOUR PATH (Revision 2) */}
      <section
        className="py-20 md:py-28 border-y border-[#E2E6EC] bg-[#EEF1F5]/50"
        aria-labelledby="choose-path-heading"
      >
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12 text-center sm:text-left mx-auto sm:mx-0">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-3">
              Commercial Pathways
            </p>
            <h2
              id="choose-path-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0B1730]"
            >
              {copy.home.choosePathHeading}
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {copy.home.paths.map((path, idx) => {
              const Icon = PATH_ICONS[idx] ?? Handshake;
              return (
                <StaggerItem key={path.id} className="h-full">
                  <SpotlightCard className="h-full group transition-transform duration-300 hover:-translate-y-1 active:translate-y-0">
                    <Link
                      href={`/contact?type=${encodeURIComponent(path.type)}`}
                      prefetch
                      className="flex flex-col justify-between items-center text-center sm:items-start sm:text-left h-full p-8 lg:p-9"
                    >
                      <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E2E6EC] bg-[#F8F7F4] text-[#0B1730] mb-7 mx-auto sm:mx-0 transition-colors group-hover:bg-[#DCE8FF] group-hover:text-[#2F6BDB] group-hover:border-[#C5D8FF]">
                          <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                        </div>
                        <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0B1730] mb-3">
                          {path.title}
                        </h3>
                        <p className="text-[15px] leading-relaxed text-[#4A5668]">
                          {path.description}
                        </p>
                      </div>
                      <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#0B1730] group-hover:text-[#2F6BDB] transition-colors">
                        {path.cta}
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. SCROLL-FILLED STATEMENT + ABOUT MERIDIAN */}
      <section className="py-24 md:py-40" aria-labelledby="about-heading">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-20 md:space-y-28">
          <div className="max-w-5xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-6">
              Meridian Global Resources
            </p>
            <ScrollFillStatement
              text={copy.home.statementBody}
              className="font-display text-[clamp(1.65rem,3.1vw,2.85rem)] font-medium leading-[1.24] tracking-[-0.028em]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pt-10 border-t border-[#E2E6EC]">
            <Reveal className="lg:col-span-5 space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068]">
                About Meridian
              </p>
              <h2
                id="about-heading"
                className="font-display text-[clamp(2rem,3.3vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0B1730]"
              >
                {copy.home.aboutHeading}
              </h2>
              <p className="text-[17px] leading-relaxed text-[#4A5668]">
                {copy.home.aboutBody}
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  prefetch
                  className="group inline-flex items-center gap-2 rounded-full border border-[#D4DCE8] bg-white px-6 py-3 text-sm font-medium text-[#0B1730] transition-all hover:border-[#0B1730] hover:bg-[#0B1730] hover:text-white"
                >
                  Discover Meridian
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <ParallaxImage offset={22} className="aspect-[16/10] w-full">
                <Image
                  src={aboutImage.path}
                  alt={aboutImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 880px"
                  className="object-cover"
                />
              </ParallaxImage>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FROM ENQUIRY TO DELIVERY — PINNED SEQUENCE (Revision 2) */}
      <section className="py-20 md:py-32 border-y border-[#E2E6EC] bg-white/60">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <HomeSequenceSection
            heading={copy.home.sequenceHeading}
            footnote={copy.home.sequenceFootnote}
            steps={copy.home.sequenceSteps}
            imagePath={shippingImage.path}
            imageAlt={shippingImage.alt}
          />
          <div className="mt-10 lg:mt-14">
            <Link
              href="/trading-capabilities"
              prefetch
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#0B1730] hover:text-[#2F6BDB] transition-colors"
            >
              Explore all six trading capabilities
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. MARKET SNAPSHOT */}
      <section className="py-20 md:py-32" aria-labelledby="market-snapshot-heading">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-3">
                Market Snapshot
              </p>
              <h2
                id="market-snapshot-heading"
                className="font-display text-[clamp(2rem,3.4vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0B1730]"
              >
                Market Insights
              </h2>
            </div>
            <Link
              href="/market-indices-insights"
              prefetch
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#0B1730] hover:text-[#2F6BDB] transition-colors shrink-0"
            >
              Open Market Indices & Insights
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          {marketResult.connected && marketResult.entries.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {marketResult.entries.slice(0, 4).map((entry) => (
                <div
                  key={entry.id}
                  className="card-surface rounded-[24px] p-6 space-y-3 relative"
                >
                  {entry.isSample && (
                    <span className="absolute top-3 right-3 rounded bg-[#DCE8FF] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#2F6BDB]">
                      Sample Data
                    </span>
                  )}
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#3C5068]">
                    {entry.sector} · {entry.delayStatus}
                  </p>
                  <p className="font-display text-lg font-medium text-[#0B1730]">
                    {entry.benchmark}
                  </p>
                  <p className="font-display text-2xl font-medium text-[#0B1730] tabular-nums">
                    {entry.currency} {entry.value.toFixed(2)} / {entry.unit}
                  </p>
                  <p className="text-xs text-[#4A5668]">
                    {entry.source} · {formatDisplayDate(entry.timestamp)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="glass-panel rounded-[28px] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl space-y-3">
                  <p className="text-[17px] leading-relaxed text-[#4A5668]">
                    {copy.marketInsights.intro}
                  </p>
                  <p className="text-xs text-[#4A5668]">
                    {copy.marketInsights.disclaimer}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0 lg:max-w-xs">
                  {copy.marketInsights.cardLabels.slice(0, 4).map((label) => (
                    <span
                      key={label}
                      className="rounded-full border border-[#E2E6EC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#3C5068]"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 7. LATEST MARKET NEWS */}
      <section
        className="py-16 md:py-24 border-t border-[#E2E6EC]"
        aria-labelledby="latest-news-heading"
      >
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-3">
                Editorial & Briefings
              </p>
              <h2
                id="latest-news-heading"
                className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0B1730]"
              >
                Latest Market News
              </h2>
            </div>
            <Link
              href="/market-indices-insights#news"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#0B1730] hover:text-[#2F6BDB] transition-colors"
            >
              Read insight
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          {latestNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestNews.map((article) => (
                <article
                  key={article.id}
                  className="card-surface rounded-[24px] p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#3C5068]">
                      <span>{article.category}</span>
                      <span>·</span>
                      <time dateTime={article.publishedAt}>
                        {formatDisplayDate(article.publishedAt)}
                      </time>
                    </div>
                    <h3 className="font-display text-xl font-medium text-[#0B1730]">
                      {article.headline}
                    </h3>
                    <p className="text-sm text-[#4A5668] leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-4 border-t border-[#E2E6EC]">
                    <span className="text-[#4A5668]">{article.publisher}</span>
                    <Link
                      href={`/market-indices-insights#${article.slug}`}
                      className="font-medium text-[#0B1730] hover:text-[#2F6BDB]"
                    >
                      Read insight
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-[24px] border border-[#E2E6EC] bg-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEF1F5] text-[#3C5068]">
                <Newspaper className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <p className="font-display text-lg font-medium text-[#0B1730]">
                  Editorial news feed ready for publication
                </p>
                <p className="text-sm text-[#4A5668] max-w-2xl leading-relaxed">
                  Verified market updates and original Meridian commentary will be
                  published here once editorial review and source licensing are completed.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. GLOBAL MARKETS */}
      <section
        className="py-20 md:py-32 border-t border-[#E2E6EC] bg-[#EEF1F5]/40"
        aria-labelledby="global-markets-heading"
      >
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068]">
                Global Markets
              </p>
              <h2
                id="global-markets-heading"
                className="font-display text-[clamp(2rem,3.4vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0B1730]"
              >
                {copy.globalMarkets.strapline}
              </h2>
              <p className="text-[16.5px] leading-relaxed text-[#4A5668]">
                {copy.globalMarkets.paragraphs[1]}
              </p>
            </div>
            <Link
              href="/global-markets"
              prefetch
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#0B1730] hover:text-[#2F6BDB] transition-colors shrink-0"
            >
              Explore Global Markets
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <WorldMap />
          </Reveal>
        </div>
      </section>

      {/* 9. COMPLIANCE & RESPONSIBLE BUSINESS */}
      <section className="py-20 md:py-32" aria-labelledby="compliance-heading">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="max-w-3xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068]">
              Compliance & Responsible Business
            </p>
            <h2
              id="compliance-heading"
              className="font-display text-[clamp(2rem,3.4vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0B1730]"
            >
              {copy.compliance.strapline}
            </h2>
            <p className="text-[16.5px] leading-relaxed text-[#4A5668]">
              {copy.compliance.intro}
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {copy.home.complianceThemes.map((theme, idx) => {
              const Icon = COMPLIANCE_ICONS[idx] ?? ShieldCheck;
              return (
                <StaggerItem key={theme}>
                  <div className="card-surface rounded-[24px] p-7 flex items-center gap-4 h-full">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF1F5] text-[#0B1730]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <p className="font-display text-lg font-medium tracking-[-0.02em] text-[#0B1730]">
                      {theme}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          <Reveal>
            <Link
              href="/compliance"
              prefetch
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#0B1730] hover:text-[#2F6BDB] transition-colors"
            >
              Read our compliance framework
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 10. CLOSING CTA */}
      <ClosingCta
        heading={copy.home.closingCtaHeading}
        buttonLabel={copy.home.closingCtaButton}
        closingLine={copy.home.closingLine}
      />

      <NextPageBanner currentHref="/" />
    </div>
  );
}
