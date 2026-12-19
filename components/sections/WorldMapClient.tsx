"use client";

import { useState } from "react";
import type { MapProjectedMarker, WorldMapData } from "@/lib/world-map";
import type { RegionMarker } from "@/content/schemas";
import { cn } from "@/lib/utils";

interface WorldMapClientProps {
  data: WorldMapData;
  regions: RegionMarker[];
  note: string;
}

export function WorldMapClient({ data, regions, note }: WorldMapClientProps) {
  const [activeMarker, setActiveMarker] = useState<MapProjectedMarker | null>(
    data.markers[0] ?? null
  );
  const verifiedRegions = regions.filter((r) => r.verified);
  const focusRegions = regions.filter((r) => !r.verified);

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-[28px] border border-[#E2E6EC] bg-gradient-to-b from-[#FFFFFF] via-[#F4F7FB] to-[#ECF1F8] p-4 sm:p-6 md:p-8 shadow-[0_20px_60px_-34px_rgba(11,23,48,0.12)]">
        <div className="dot-grid-motif absolute inset-0 opacity-35 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 text-[#0B1730] font-medium">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2F6BDB] ring-4 ring-[#DCE8FF]" aria-hidden="true" />
              Verified headquarters
            </span>
            <span className="inline-flex items-center gap-2 text-[#4A5668]">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#DDE4EE] border border-[#C6D1E0]" aria-hidden="true" />
              Unverified / unshaded
            </span>
          </div>
          {activeMarker && (
            <span className="rounded-full border border-[#E2E6EC] bg-white/85 px-3 py-1 font-medium text-[#0B1730]">
              {activeMarker.name}
            </span>
          )}
        </div>

        <div className="relative z-10 w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${data.width} ${data.height}`}
            className="w-full h-auto block"
            role="img"
            aria-label="World map highlighting verified Meridian Global Resources headquarters in Dubai, United Arab Emirates"
          >
            {/* Ocean outline */}
            <path
              d={data.spherePath}
              fill="#F3F6FA"
              stroke="#DCE3EE"
              strokeWidth="1"
            />

            {/* Country polygons — pale silver; only verified countries take accent tint */}
            <g>
              {data.countries.map((country) => (
                <path
                  key={country.id}
                  d={country.d}
                  fill={country.verified ? "#C9DCFF" : "#DEE4EC"}
                  stroke={country.verified ? "#2F6BDB" : "#F8F9FB"}
                  strokeWidth={country.verified ? "0.9" : "0.55"}
                  className="transition-colors duration-300"
                />
              ))}
            </g>

            {/* Verified HQ markers only */}
            {data.markers
              .filter((m) => m.verified)
              .map((marker) => (
                <g
                  key={marker.id}
                  transform={`translate(${marker.x} ${marker.y})`}
                  className="cursor-pointer focus:outline-none"
                  tabIndex={0}
                  role="button"
                  aria-label={marker.name}
                  onMouseEnter={() => setActiveMarker(marker)}
                  onFocus={() => setActiveMarker(marker)}
                  onClick={() => setActiveMarker(marker)}
                >
                  <circle
                    r="16"
                    fill="#2F6BDB"
                    fillOpacity="0.18"
                    className="hq-pulse-ring"
                  />
                  <circle
                    r="8.5"
                    fill="#DCE8FF"
                    stroke="#2F6BDB"
                    strokeWidth="1.25"
                  />
                  <circle r="3.6" fill="#0B1730" />
                  <g transform="translate(14 -20)">
                    <rect
                      x="0"
                      y="0"
                      width="102"
                      height="24"
                      rx="12"
                      fill="#FFFFFF"
                      fillOpacity="0.94"
                      stroke="#D3DCE8"
                      strokeWidth="0.9"
                    />
                    <text
                      x="51"
                      y="15.5"
                      textAnchor="middle"
                      fill="#0B1730"
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="var(--font-sans), sans-serif"
                    >
                      Dubai (HQ)
                    </text>
                  </g>
                </g>
              ))}
          </svg>
        </div>
      </div>

      {/* Accessible text list fallback */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        <div className="md:col-span-5 rounded-[20px] border border-[#E2E6EC] bg-white p-5">
          <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#2F6BDB] mb-3">
            Verified Location
          </h3>
          <ul className="space-y-2.5 text-sm">
            {verifiedRegions.map((r) => (
              <li key={r.id} className="space-y-1">
                <p className="font-medium text-[#0B1730]">{r.name}</p>
                <p className="text-xs text-[#4A5668] leading-relaxed">{r.summary}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7 rounded-[20px] border border-[#E2E6EC] bg-[#EEF1F5]/55 p-5">
          <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#3C5068] mb-3">
            Commercial Focus Regions (Text Summary)
          </h3>
          <ul className="flex flex-wrap gap-2 mb-3">
            {focusRegions.map((r) => (
              <li
                key={r.id}
                className={cn(
                  "rounded-full border border-[#DCE3EE] bg-white px-3.5 py-1 text-xs font-medium text-[#3C5068]"
                )}
              >
                {r.name}
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#4A5668] leading-relaxed">{note}</p>
        </div>
      </div>
    </div>
  );
}
