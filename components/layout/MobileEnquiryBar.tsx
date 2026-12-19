"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

/**
 * Slim bottom enquiry bar visible on small screens (< 640px).
 * Automatically hides on /contact or whenever the enquiry form is visible.
 */
export function MobileEnquiryBar() {
  const pathname = usePathname();
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    if (pathname === "/contact") {
      setFormVisible(true);
      return;
    }
    setFormVisible(false);
    const el = document.getElementById("commercial-enquiry-form");
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFormVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  if (formVisible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 sm:hidden border-t border-[#E2E6EC] glass-panel-strong px-4 py-2.5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-[#4A5668] truncate">
          Meridian Global Resources
        </span>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0B1730] px-4 py-2 text-xs font-medium text-white"
        >
          Commercial Enquiries
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
