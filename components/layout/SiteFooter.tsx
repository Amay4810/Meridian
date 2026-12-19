import Link from "next/link";
import { MeridianWordmark } from "@/components/brand/MeridianWordmark";
import { DubaiClock } from "@/components/ui/DubaiClock";
import { getPublicSiteConfig } from "@/lib/env";
import { getSiteCopy } from "@/lib/content";

/**
 * Institutional light-theme footer.
 * Contact details and domain render strictly from verified environment variables;
 * empty variables are omitted rather than invented.
 */
export function SiteFooter() {
  const copy = getSiteCopy();
  const { contactEmail, contactPhone, siteUrl } = getPublicSiteConfig();

  return (
    <footer className="relative border-t border-[#E2E6EC] bg-[#EEF1F5]/75 text-[#0B1730] pb-20 sm:pb-0">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#E2E6EC] text-center sm:text-left">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5 flex flex-col items-center sm:items-start">
            <MeridianWordmark />
            <p className="font-display text-lg font-medium tracking-[-0.02em] text-[#0B1730] max-w-sm">
              {copy.brand.footerTagline}
            </p>
            <div className="space-y-1.5 text-sm text-[#4A5668]">
              <p>{copy.brand.descriptor}</p>
              <p className="text-[#0B1730] font-medium">{copy.brand.location}</p>
              {contactEmail && (
                <p>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="hover:text-[#2F6BDB] transition-colors"
                  >
                    {contactEmail}
                  </a>
                </p>
              )}
              {contactPhone && (
                <p>
                  <a
                    href={`tel:${contactPhone.replace(/[^+\d]/g, "")}`}
                    className="hover:text-[#2F6BDB] transition-colors"
                  >
                    {contactPhone}
                  </a>
                </p>
              )}
              {siteUrl && (
                <p>
                  <a
                    href={siteUrl}
                    className="hover:text-[#2F6BDB] transition-colors"
                    rel="noopener noreferrer"
                  >
                    {siteUrl.replace(/^https?:\/\//, "")}
                  </a>
                </p>
              )}
            </div>
            <DubaiClock className="pt-1" />
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-5">
              Navigation
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {copy.footerLinks.slice(0, 7).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#4A5668] transition-colors hover:text-[#0B1730]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Enquiry Column */}
          <div className="md:col-span-3 space-y-5">
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068]">
              Legal & Enquiries
            </h2>
            <ul className="space-y-3 text-sm">
              {copy.footerLinks.slice(7).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#4A5668] transition-colors hover:text-[#0B1730]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#0B1730] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#17284A]"
              >
                Submit a Commercial Enquiry
              </Link>
            </div>
          </div>
        </div>

        {/* Legal Note & Copyright */}
        <div className="pt-8 space-y-4">
          <p className="text-xs leading-relaxed text-[#4A5668] max-w-5xl">
            {copy.brand.legalNote}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#4A5668]">
            <p>{copy.brand.copyright}</p>
            <p>{copy.brand.legalName}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
