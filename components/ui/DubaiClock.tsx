"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { formatDubaiTime } from "@/lib/utils";

/**
 * Displays live current time in Dubai (Asia/Dubai, GST UTC+4).
 * Client-rendered after mount to prevent hydration mismatch.
 */
export function DubaiClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(formatDubaiTime(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs text-[#4A5668] tabular-nums ${className ?? ""}`}
      title="Current local time in Dubai (Gulf Standard Time, UTC+4)"
    >
      <Clock className="h-3.5 w-3.5 text-[#3C5068]" strokeWidth={1.6} aria-hidden="true" />
      <span>Dubai (GST): {time ?? "—"}</span>
    </span>
  );
}
