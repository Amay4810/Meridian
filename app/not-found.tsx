import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 pt-28 pb-20">
      <div className="max-w-lg text-center space-y-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#2F6BDB]">
          404
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#0B1730]">
          Page not found
        </h1>
        <p className="text-base text-[#4A5668] leading-relaxed">
          The page you are looking for may have moved or does not exist.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B1730] px-6 py-3 text-sm font-medium text-white hover:bg-[#17284A]"
          >
            Return Home
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E6EC] bg-white px-6 py-3 text-sm font-medium text-[#0B1730] hover:border-[#0B1730]"
          >
            Contact Meridian
          </Link>
        </div>
      </div>
    </section>
  );
}
