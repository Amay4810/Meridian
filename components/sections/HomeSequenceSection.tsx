"use client";

import Image from "next/image";
import { ClipboardCheck, Compass, FileCheck2, ShieldCheck } from "lucide-react";
import { PinnedSequence, type PinnedStepItem } from "@/lib/motion";

interface HomeSequenceProps {
  heading: string;
  footnote: string;
  steps: Array<{ id: string; title: string; description: string }>;
  imagePath: string;
  imageAlt: string;
}

const ICONS = [
  <Compass key="engage" className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />,
  <ShieldCheck key="verify" className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />,
  <FileCheck2 key="structure" className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />,
  <ClipboardCheck key="coordinate" className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />,
];

export function HomeSequenceSection({
  heading,
  footnote,
  steps,
  imagePath,
  imageAlt,
}: HomeSequenceProps) {
  const items: PinnedStepItem[] = steps.map((step, idx) => ({
    id: step.id,
    number: String(idx + 1).padStart(2, "0"),
    title: step.title,
    description: step.description,
    icon: ICONS[idx],
  }));

  return (
    <PinnedSequence
      eyebrow="Process"
      heading={heading}
      steps={items}
      footnote={footnote}
      mediaSlot={
        <div className="relative aspect-[16/6] w-full overflow-hidden rounded-[24px] border border-[#E2E6EC] bg-[#EEF1F5]">
          <Image
            src={imagePath}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 760px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#F8F7F4]/30 via-transparent to-transparent"
          />
        </div>
      }
    />
  );
}
