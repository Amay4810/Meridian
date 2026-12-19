import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getNextPage } from "@/lib/content";

interface NextPageBannerProps {
  currentHref: string;
  ctaLabel?: string;
  ctaHref?: string;
}

/**
 * End-of-page journey aid linking to the next page in the primary nav order.
 */
export function NextPageBanner({
  currentHref,
  ctaLabel = "Submit a Commercial Enquiry",
  ctaHref = "/contact",
}: NextPageBannerProps) {
  const next = getNextPage(currentHref);
  if (!next) return null;

  return (
    <section
      aria-label="Continue exploring"
      className="border-t border-[#E2E6EC] bg-[#F8F7F4]"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <Link
            href={next.href}
            prefetch
            className="group inline-flex flex-col gap-2 max-w-xl"
          >
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068]">
              Next
            </span>
            <span className="inline-flex items-center gap-3 font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0B1730] transition-colors group-hover:text-[#2F6BDB]">
              {next.label}
              <ArrowRight
                className="h-7 w-7 text-[#3C5068] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#2F6BDB]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
          </Link>

          <Link
            href={ctaHref}
            prefetch
            className="inline-flex self-start md:self-auto items-center justify-center rounded-full border border-[#E2E6EC] bg-white px-6 py-3 text-sm font-medium text-[#0B1730] transition-all hover:border-[#0B1730] hover:bg-[#0B1730] hover:text-white"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
