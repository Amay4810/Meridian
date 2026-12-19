import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCommoditiesData, getImageByKey, getPageSeo } from "@/lib/content";
import { getPublicSiteConfig } from "@/lib/env";
import { PageBanner } from "@/components/layout/PageBanner";
import { NextPageBanner } from "@/components/layout/NextPageBanner";
import { CommoditiesExplorer } from "@/components/features/CommoditiesExplorer";
import { Reveal } from "@/lib/motion";

const seo = getPageSeo("/commodities");
const { siteUrl } = getPublicSiteConfig();

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  ...(siteUrl ? { alternates: { canonical: "/commodities" } } : {}),
};

export default function CommoditiesPage() {
  const data = getCommoditiesData();
  const bannerImage = getImageByKey("sector-fertilisers");

  return (
    <div>
      <PageBanner
        breadcrumb="Commodities"
        eyebrow="Our Markets & Commodities"
        title="Our Commodities"
        strapline="A diversified portfolio of essential resources."
        image={bannerImage}
      />

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="max-w-3xl">
            <p className="text-[18px] leading-[1.65] text-[#4A5668]">
              {data.intro}
            </p>
          </Reveal>

          <CommoditiesExplorer categories={data.categories} />

          {/* Commodity Enquiry CTA */}
          <Reveal className="pt-8">
            <div className="glass-panel rounded-[28px] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0B1730]">
                  Require a specific grade, origin or delivery basis?
                </h2>
                <p className="text-sm sm:text-[15px] text-[#4A5668]">
                  Share your requirement directly so our team can assess availability, counterparties and commercial terms.
                </p>
              </div>
              <Link
                href="/contact?type=Purchase"
                className="inline-flex shrink-0 self-start md:self-auto items-center gap-2 rounded-full bg-[#0B1730] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#17284A]"
              >
                Enquire About a Commodity
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Verbatim Product Availability Disclaimer */}
          <Reveal>
            <div className="rounded-[20px] border border-[#E2E6EC] bg-[#EEF1F5]/55 p-6 sm:p-8">
              <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#3C5068] mb-2">
                Commodity Disclaimer
              </h3>
              <p className="text-sm leading-relaxed text-[#4A5668]">
                {data.disclaimer}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <NextPageBanner currentHref="/commodities" />
    </div>
  );
}
