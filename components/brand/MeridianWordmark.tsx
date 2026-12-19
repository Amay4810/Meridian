import { cn } from "@/lib/utils";

interface MeridianWordmarkProps {
  className?: string;
  compact?: boolean;
}

/**
 * Minimal geometric Meridian mark + institutional wordmark.
 * Original vector mark representing meridians / precision trade alignment.
 */
export function MeridianWordmark({ className, compact = false }: MeridianWordmarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="16" cy="16" r="13.25" stroke="#0B1730" strokeWidth="1.4" />
        <ellipse
          cx="16"
          cy="16"
          rx="6.2"
          ry="13.25"
          stroke="#3C5068"
          strokeWidth="1.15"
        />
        <line x1="2.75" y1="16" x2="29.25" y2="16" stroke="#3C5068" strokeWidth="1.05" />
        <circle cx="16" cy="16" r="2.2" fill="#2F6BDB" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[14px] sm:text-[15px] font-semibold tracking-[0.14em] text-[#0B1730]">
          MERIDIAN
        </span>
        <span className="text-[9px] font-medium tracking-[0.18em] text-[#4A5668] mt-[3px]">
          GLOBAL RESOURCES
        </span>
      </span>
    </span>
  );
}
