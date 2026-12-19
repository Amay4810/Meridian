import type { Metadata } from "next";
import { getImageByKey, getPageSeo, getSiteCopy } from "@/lib/content";
import { getPublicSiteConfig } from "@/lib/env";
import { PageBanner } from "@/components/layout/PageBanner";
import { NextPageBanner } from "@/components/layout/NextPageBanner";
import { CapabilitiesStorySection } from "@/components/sections/CapabilitiesStorySection";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Reveal } from "@/lib/motion";

const seo = getPageSeo("/trading-capabilities");
const { siteUrl } = getPublicSiteConfig();

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  ...(siteUrl ? { alternates: { canonical: "/trading-capabilities" } } : {}),
};

export default function TradingCapabilitiesPage() {
  const copy = getSiteCopy();
  const bannerImage = getImageByKey("capabilities-shipping");

  return (
    <div>
      <PageBanner
        breadcrumb="Trading Capabilities"
        eyebrow="Commercial Execution"
        title={copy.capabilities.title}
        strapline={copy.capabilities.strapline}
        image={bannerImage}
      />

      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal className="max-w-3xl">
            <p className="text-[19px] sm:text-[21px] leading-[1.6] text-[#0B1730]">
              {copy.capabilities.intro}
            </p>
          </Reveal>

          {/* Pinned scroll story across all six capabilities */}
          <CapabilitiesStorySection
            heading={copy.capabilities.strapline}
            items={copy.capabilities.items}
          />
        </div>
      </section>

      <ClosingCta
        heading={copy.capabilities.cta}
        buttonLabel="Submit a Commercial Enquiry"
      />

      <NextPageBanner currentHref="/trading-capabilities" />
    </div>
  );
}
