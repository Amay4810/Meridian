import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MagneticWrapper, Reveal } from "@/lib/motion";

interface ClosingCtaProps {
  heading: string;
  buttonLabel: string;
  href?: string;
  closingLine?: string;
}

export function ClosingCta({
  heading,
  buttonLabel,
  href = "/contact",
  closingLine,
}: ClosingCtaProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-[#DCE4EF] bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FC] to-[#E5EEFA] px-6 py-16 sm:px-12 md:px-20 md:py-24 text-center shadow-[0_24px_70px_-36px_rgba(11,23,48,0.14)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-72 w-[680px] rounded-full bg-[#DCE8FF]/70 blur-3xl"
            />
            <div className="relative z-10 mx-auto max-w-3xl">
              <div className="accent-hairline w-24 mx-auto mb-8" aria-hidden="true" />
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0B1730]">
                {heading}
              </h2>
              {closingLine && (
                <p className="mt-5 text-base sm:text-lg text-[#4A5668]">
                  {closingLine}
                </p>
              )}
              <div className="mt-10">
                <MagneticWrapper>
                  <Link
                    href={href}
                    prefetch
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B1730] px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-[#17284A] hover:shadow-[0_14px_34px_-12px_rgba(47,107,219,0.55)]"
                  >
                    {buttonLabel}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </Link>
                </MagneticWrapper>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
