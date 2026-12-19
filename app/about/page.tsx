import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getImageByKey, getPageSeo, getSiteCopy } from "@/lib/content";
import { getPublicSiteConfig } from "@/lib/env";
import { PageBanner } from "@/components/layout/PageBanner";
import { NextPageBanner } from "@/components/layout/NextPageBanner";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Reveal, SpotlightCard, StaggerGroup, StaggerItem } from "@/lib/motion";

const seo = getPageSeo("/about");
const { siteUrl } = getPublicSiteConfig();

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  ...(siteUrl ? { alternates: { canonical: "/about" } } : {}),
};

export default function AboutPage() {
  const copy = getSiteCopy();
  const bannerImage = getImageByKey("about-logistics");

  return (
    <div>
      <PageBanner
        breadcrumb="About"
        eyebrow="Corporate Profile"
        title={copy.about.title}
        strapline={copy.about.strapline}
        image={bannerImage}
      />

      {/* Company Overview */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-6 text-[18px] leading-[1.7] text-[#4A5668]">
            {copy.about.paragraphs.map((p, idx) => (
              <p key={idx} className={idx === 0 ? "text-[#0B1730] text-[20px] sm:text-[22px] leading-[1.55] font-normal" : ""}>
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <SpotlightCard className="h-full p-8 sm:p-12">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#2F6BDB] mb-4">
                  01
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0B1730] mb-5">
                  {copy.about.visionTitle}
                </h2>
                <p className="text-[17px] leading-relaxed text-[#4A5668]">
                  {copy.about.vision}
                </p>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.08}>
              <SpotlightCard className="h-full p-8 sm:p-12">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#2F6BDB] mb-4">
                  02
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0B1730] mb-5">
                  {copy.about.missionTitle}
                </h2>
                <p className="text-[17px] leading-relaxed text-[#4A5668]">
                  {copy.about.mission}
                </p>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 md:py-28 border-y border-[#E2E6EC] bg-[#EEF1F5]/45">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-3">
              Guiding Principles
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium tracking-[-0.03em] text-[#0B1730]">
              {copy.about.valuesTitle}
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {copy.about.values.map((val, idx) => (
              <StaggerItem key={val.title}>
                <div className="card-surface rounded-[24px] p-7 h-full space-y-3">
                  <span className="text-xs font-medium text-[#2F6BDB] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0B1730]">
                    {val.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#4A5668]">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Why Work With Meridian */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="max-w-3xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068]">
              {copy.about.whyHeading}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0B1730]">
              {copy.about.whyStrapline}
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 border-t border-[#E2E6EC] pt-10">
            {copy.about.whyPoints.map((pt) => (
              <StaggerItem key={pt.title} className="space-y-2">
                <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#0B1730]">
                  {pt.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4A5668]">
                  {pt.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal>
            <p className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0B1730] max-w-3xl pt-4">
              {copy.about.whyClosing}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Partner With Us */}
      <section className="py-20 md:py-28 border-t border-[#E2E6EC] bg-white/70">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068]">
              {copy.about.partnerHeading}
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0B1730]">
              {copy.about.partnerStrapline}
            </h2>
            <p className="text-[16px] leading-relaxed text-[#4A5668]">
              {copy.about.partnerIntro}
            </p>
            <p className="text-[15px] leading-relaxed text-[#4A5668]">
              {copy.about.partnerOutro}
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/contact?type=Supply"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B1730] px-6 py-3 text-sm font-medium text-white hover:bg-[#17284A]"
              >
                {copy.about.partnerCtaSupply}
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </Link>
              <Link
                href="/contact?type=Purchase"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4DCE8] bg-white px-6 py-3 text-sm font-medium text-[#0B1730] hover:border-[#0B1730]"
              >
                {copy.about.partnerCtaPurchase}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[28px] border border-[#E2E6EC] bg-[#F8F7F4] p-8 sm:p-10">
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-6">
                We welcome engagement with
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {copy.about.partnerGroups.map((group) => (
                  <li key={group} className="flex items-start gap-2.5 text-sm text-[#0B1730]">
                    <CheckCircle2
                      className="h-4 w-4 text-[#2F6BDB] mt-0.5 shrink-0"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <span>{group}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <ClosingCta
        heading={copy.about.closingCta}
        buttonLabel="Contact Meridian"
      />

      <NextPageBanner currentHref="/about" />
    </div>
  );
}
