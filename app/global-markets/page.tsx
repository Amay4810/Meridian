import type { Metadata } from "next";
import { getImageByKey, getPageSeo, getSiteCopy } from "@/lib/content";
import { getPublicSiteConfig } from "@/lib/env";
import { PageBanner } from "@/components/layout/PageBanner";
import { NextPageBanner } from "@/components/layout/NextPageBanner";
import { WorldMap } from "@/components/sections/WorldMap";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Reveal, StaggerGroup, StaggerItem } from "@/lib/motion";

const seo = getPageSeo("/global-markets");
const { siteUrl } = getPublicSiteConfig();

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  ...(siteUrl ? { alternates: { canonical: "/global-markets" } } : {}),
};

export default function GlobalMarketsPage() {
  const copy = getSiteCopy();
  const bannerImage = getImageByKey("dubai-coast-trade");

  return (
    <div>
      <PageBanner
        breadcrumb="Global Markets"
        eyebrow="Regional Reach"
        title={copy.globalMarkets.title}
        strapline={copy.globalMarkets.strapline}
        image={bannerImage}
      />

      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
          <Reveal className="max-w-3xl space-y-5 text-[18px] leading-[1.7] text-[#4A5668]">
            {copy.globalMarkets.paragraphs.map((p, idx) => (
              <p key={idx} className={idx === 0 ? "text-[#0B1730] text-[20px] sm:text-[22px] leading-[1.55]" : ""}>
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal>
            <WorldMap />
          </Reveal>

          {/* Market Approach */}
          <div className="space-y-10 pt-8 border-t border-[#E2E6EC]">
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-3">
                Methodology
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium tracking-[-0.03em] text-[#0B1730]">
                {copy.globalMarkets.approachTitle}
              </h2>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {copy.globalMarkets.approach.map((item, idx) => (
                <StaggerItem key={item.title}>
                  <div className="card-surface rounded-[24px] p-7 h-full space-y-3">
                    <span className="text-xs font-medium text-[#2F6BDB] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#0B1730]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4A5668]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <ClosingCta
        heading={copy.globalMarkets.cta}
        buttonLabel="Contact Meridian"
      />

      <NextPageBanner currentHref="/global-markets" />
    </div>
  );
}
