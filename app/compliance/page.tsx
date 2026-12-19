import type { Metadata } from "next";
import { ShieldCheck, Check } from "lucide-react";
import { getImageByKey, getPageSeo, getSiteCopy } from "@/lib/content";
import { getPublicSiteConfig } from "@/lib/env";
import { PageBanner } from "@/components/layout/PageBanner";
import { NextPageBanner } from "@/components/layout/NextPageBanner";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Reveal, StaggerGroup, StaggerItem } from "@/lib/motion";

const seo = getPageSeo("/compliance");
const { siteUrl } = getPublicSiteConfig();

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  ...(siteUrl ? { alternates: { canonical: "/compliance" } } : {}),
};

export default function CompliancePage() {
  const copy = getSiteCopy();
  const bannerImage = getImageByKey("compliance-inspection");

  return (
    <div>
      <PageBanner
        breadcrumb="Compliance"
        eyebrow="Governance & Risk"
        title={copy.compliance.title}
        strapline={copy.compliance.strapline}
        image={bannerImage}
      />

      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Intro */}
          <Reveal className="max-w-3xl">
            <p className="text-[19px] sm:text-[21px] leading-[1.6] text-[#0B1730]">
              {copy.compliance.intro}
            </p>
          </Reveal>

          {/* Framework */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-[#E2E6EC] pt-14">
            <Reveal className="lg:col-span-4 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#2F6BDB]">
                Due Diligence
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0B1730]">
                {copy.compliance.frameworkTitle}
              </h2>
            </Reveal>

            <div className="lg:col-span-8 space-y-8">
              <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {copy.compliance.framework.map((item) => (
                  <StaggerItem key={item}>
                    <div className="card-surface rounded-[20px] p-6 flex items-start gap-3.5 h-full">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCE8FF] text-[#2F6BDB]">
                        <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <p className="text-[15px] leading-relaxed text-[#0B1730]">
                        {item}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <Reveal className="space-y-4 text-[15.5px] leading-relaxed text-[#4A5668] pt-2">
                {copy.compliance.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </Reveal>
            </div>
          </div>

          {/* Responsible Business */}
          <div className="rounded-[32px] border border-[#E2E6EC] bg-[#EEF1F5]/55 p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-6 space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068]">
                {copy.compliance.responsibleTitle}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-[#0B1730]">
                {copy.compliance.responsibleStrapline}
              </h2>
              <p className="text-[16px] leading-relaxed text-[#4A5668]">
                {copy.compliance.responsibleIntro}
              </p>
              <p className="text-[15.5px] leading-relaxed text-[#4A5668]">
                {copy.compliance.responsibleSecond}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-5">
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068]">
                {copy.compliance.commitmentsTitle}
              </h3>
              <ul className="space-y-3.5">
                {copy.compliance.commitments.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-3 rounded-[16px] bg-white border border-[#E2E6EC] px-5 py-4 text-sm text-[#0B1730]"
                  >
                    <Check
                      className="h-4 w-4 text-[#2F6BDB] mt-0.5 shrink-0"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-relaxed text-[#4A5668] pt-2">
                {copy.compliance.publicationNote}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingCta
        heading="Start a commercial conversation"
        buttonLabel="Contact Meridian"
      />

      <NextPageBanner currentHref="/compliance" />
    </div>
  );
}
