import Image from "next/image";
import { Breadcrumbs } from "./Breadcrumbs";
import { MaskedLine, ParallaxImage, Reveal } from "@/lib/motion";
import type { ImageAsset } from "@/content/schemas";

interface PageBannerProps {
  breadcrumb: string;
  eyebrow?: string;
  title: string;
  strapline?: string;
  image?: ImageAsset;
  compact?: boolean;
}

export function PageBanner({
  breadcrumb,
  eyebrow,
  title,
  strapline,
  image,
  compact = false,
}: PageBannerProps) {
  return (
    <section className="relative pt-28 md:pt-36 pb-12 md:pb-16 overflow-x-clip">
      {/* Subtle top aurora tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] -z-10 overflow-hidden"
      >
        <div className="aurora-blob-a absolute -top-24 left-[8%] h-[360px] w-[520px] rounded-full bg-[#DCE8FF]/45 blur-[100px]" />
        <div className="aurora-blob-b absolute -top-12 right-[6%] h-[300px] w-[420px] rounded-full bg-[#EEF1F5] blur-[90px]" />
        <div className="dot-grid-motif absolute inset-0 opacity-45" />
      </div>

      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-8">
        <div className="flex justify-center sm:justify-start">
          <Breadcrumbs current={breadcrumb} />
        </div>
        <div className="max-w-4xl text-center sm:text-left mx-auto sm:mx-0">
          {eyebrow && (
            <Reveal delay={0.04} y={14}>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#3C5068] mb-4">
                {eyebrow}
              </p>
            </Reveal>
          )}
          <h1 className="font-display text-[clamp(2.45rem,5.2vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[#0B1730]">
            <MaskedLine mountImmediate>{title}</MaskedLine>
          </h1>
          {strapline && (
            <Reveal delay={0.14} y={16}>
              <p className="mt-5 font-display text-xl sm:text-2xl font-normal tracking-[-0.015em] text-[#4A5668] max-w-2xl mx-auto sm:mx-0">
                {strapline}
              </p>
            </Reveal>
          )}
        </div>

        {image && (
          <div className={compact ? "mt-10" : "mt-12 md:mt-16"}>
            <ParallaxImage
              offset={18}
              className={
                compact
                  ? "aspect-[16/6.2] max-h-[380px] w-full"
                  : "aspect-[16/7.4] max-h-[520px] w-full"
              }
            >
              <Image
                src={image.path}
                alt={image.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1520px"
                className="object-cover"
                unoptimized={image.path.endsWith(".svg")}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F8F7F4]/25 via-transparent to-white/15"
              />
            </ParallaxImage>
          </div>
        )}
      </div>
    </section>
  );
}
