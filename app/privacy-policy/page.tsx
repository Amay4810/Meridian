import type { Metadata } from "next";
import { getPageSeo } from "@/lib/content";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

const seo = getPageSeo("/privacy-policy");

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  robots: { index: false, follow: false },
};

const SECTIONS = [
  "1. Controller & Entity Details",
  "2. Information Collected Through Enquiries",
  "3. Purpose & Legal Basis of Processing",
  "4. Retention, Security & Access Controls",
  "5. Cookies & Optional Analytics",
  "6. Cross-Border Transfers & Counterparty Review",
  "7. Your Rights & Contact Channel",
];

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-28 md:pt-36 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs current="Privacy Policy" />

        <div
          role="note"
          className="rounded-[20px] border border-[#2F6BDB]/35 bg-[#DCE8FF]/45 px-5 py-4 text-sm font-medium text-[#0B1730]"
        >
          Draft – pending legal review. Do not rely on this page as final legal
          documentation. Approved privacy language must be inserted by qualified
          counsel before public launch.
        </div>

        <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium tracking-[-0.03em] text-[#0B1730]">
          Privacy Policy
        </h1>

        <p className="text-base leading-relaxed text-[#4A5668]">
          This structural placeholder reserves the Privacy Policy route for
          Meridian Global Resources L.L.C-FZ, Dubai, United Arab Emirates.
          Replace each section below with reviewed legal text reflecting actual
          data-handling, retention, mail routing, CRM and cookie controls.
        </p>

        <div className="divide-y divide-[#E2E6EC] border-y border-[#E2E6EC]">
          {SECTIONS.map((heading) => (
            <div key={heading} className="py-6 space-y-2">
              <h2 className="font-display text-xl font-medium text-[#0B1730]">
                {heading}
              </h2>
              <p className="text-sm text-[#4A5668]">
                Content pending legal review and corporate approval prior to launch.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
