import { Suspense } from "react";
import type { Metadata } from "next";
import { MapPin, Building2, Mail, Phone, Globe } from "lucide-react";
import {
  getAllPublishedCommodities,
  getPageSeo,
  getSiteCopy,
} from "@/lib/content";
import { getPublicSiteConfig } from "@/lib/env";
import { PageBanner } from "@/components/layout/PageBanner";
import { EnquiryWizard } from "@/components/features/EnquiryWizard";
import { DubaiClock } from "@/components/ui/DubaiClock";
import { Skeleton } from "@/components/ui/Skeleton";

const seo = getPageSeo("/contact");
const { siteUrl, contactEmail, contactPhone, enableEnquiryAttachments } =
  getPublicSiteConfig();

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  ...(siteUrl ? { alternates: { canonical: "/contact" } } : {}),
};

export default function ContactPage() {
  const copy = getSiteCopy();
  const commodityNames = getAllPublishedCommodities().map((c) => c.name);

  return (
    <div>
      <PageBanner
        breadcrumb="Contact"
        eyebrow="Commercial Enquiries"
        title={copy.contact.title}
        strapline={copy.contact.intro}
      />

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Verified Details Panel */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="glass-panel rounded-[28px] p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Building2
                      className="h-4.5 w-4.5 text-[#2F6BDB] mt-1 shrink-0"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C5068]">
                        Legal Entity
                      </p>
                      <p className="text-[15px] font-medium text-[#0B1730] mt-0.5">
                        {copy.contact.legalName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="h-4.5 w-4.5 text-[#2F6BDB] mt-1 shrink-0"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C5068]">
                        Headquarters
                      </p>
                      <p className="text-[15px] text-[#0B1730] mt-0.5">
                        {copy.contact.location}
                      </p>
                    </div>
                  </div>

                  {contactEmail && (
                    <div className="flex items-start gap-3">
                      <Mail
                        className="h-4.5 w-4.5 text-[#2F6BDB] mt-1 shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C5068]">
                          Corporate Email
                        </p>
                        <a
                          href={`mailto:${contactEmail}`}
                          className="text-[15px] text-[#0B1730] hover:text-[#2F6BDB] transition-colors"
                        >
                          {contactEmail}
                        </a>
                      </div>
                    </div>
                  )}

                  {contactPhone && (
                    <div className="flex items-start gap-3">
                      <Phone
                        className="h-4.5 w-4.5 text-[#2F6BDB] mt-1 shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C5068]">
                          Telephone
                        </p>
                        <a
                          href={`tel:${contactPhone.replace(/[^+\d]/g, "")}`}
                          className="text-[15px] text-[#0B1730] hover:text-[#2F6BDB] transition-colors"
                        >
                          {contactPhone}
                        </a>
                      </div>
                    </div>
                  )}

                  {siteUrl && (
                    <div className="flex items-start gap-3">
                      <Globe
                        className="h-4.5 w-4.5 text-[#2F6BDB] mt-1 shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3C5068]">
                          Website
                        </p>
                        <a
                          href={siteUrl}
                          className="text-[15px] text-[#0B1730] hover:text-[#2F6BDB] transition-colors"
                          rel="noopener noreferrer"
                        >
                          {siteUrl.replace(/^https?:\/\//, "")}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-5 border-t border-[#E2E6EC]">
                  <DubaiClock />
                </div>
              </div>
            </aside>

            {/* Right Three-Step Enquiry Form */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-[28px] border border-[#E2E6EC] bg-white p-10 space-y-6">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-32 w-full" />
                  </div>
                }
              >
                <EnquiryWizard
                  commodities={commodityNames}
                  steps={copy.contact.steps}
                  buttonLabel={copy.contact.buttonLabel}
                  confirmationText={copy.contact.confirmation}
                  privacyNote={copy.contact.privacyNote}
                  attachmentsEnabled={enableEnquiryAttachments}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
