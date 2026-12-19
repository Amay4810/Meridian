"use client";

import {
  FileText,
  Globe,
  Handshake,
  Layers,
  Repeat,
  Ship,
} from "lucide-react";
import { PinnedSequence, type PinnedStepItem } from "@/lib/motion";

interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  globe: <Globe className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />,
  handshake: <Handshake className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />,
  layers: <Layers className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />,
  "file-text": <FileText className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />,
  ship: <Ship className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />,
  repeat: <Repeat className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />,
};

export function CapabilitiesStorySection({
  heading,
  items,
}: {
  heading: string;
  items: CapabilityItem[];
}) {
  const steps: PinnedStepItem[] = items.map((item, idx) => ({
    id: item.id,
    number: String(idx + 1).padStart(2, "0"),
    title: item.title,
    description: item.description,
    icon: ICON_MAP[item.icon] ?? ICON_MAP.globe,
  }));

  return (
    <PinnedSequence
      eyebrow="Six Commercial Capabilities"
      heading={heading}
      steps={steps}
      footnote="Capabilities describe transaction coordination roles; Meridian does not claim ownership of logistics or inspection assets unless expressly confirmed."
    />
  );
}
