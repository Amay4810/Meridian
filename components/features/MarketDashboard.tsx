"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpDown, ExternalLink, Filter, Info } from "lucide-react";
import type { MarketDataResult } from "@/lib/market-data/provider";
import { formatDisplayDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

const SECTORS = [
  "All",
  "Fertilisers",
  "Agriculture",
  "Metals & Minerals",
  "Energy",
] as const;

type SortField = "benchmark" | "value" | "change" | "timestamp";

interface MarketDashboardProps {
  result: MarketDataResult;
  cardLabels: string[];
}

export function MarketDashboard({ result, cardLabels }: MarketDashboardProps) {
  const [sectorFilter, setSectorFilter] = useState<string>("All");
  const [regionFilter, setRegionFilter] = useState<string>("All");
  const [sortField, setSortField] = useState<SortField>("benchmark");
  const [sortAsc, setSortAsc] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const regions = useMemo(() => {
    const set = new Set(result.entries.map((e) => e.region));
    return ["All", ...Array.from(set)];
  }, [result.entries]);

  const filtered = useMemo(() => {
    const list = result.entries.filter((entry) => {
      if (sectorFilter !== "All" && entry.sector !== sectorFilter) return false;
      if (regionFilter !== "All" && entry.region !== regionFilter) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      let cmp = 0;
      if (sortField === "benchmark") cmp = a.benchmark.localeCompare(b.benchmark);
      if (sortField === "value") cmp = a.value - b.value;
      if (sortField === "change") cmp = (a.change ?? 0) - (b.change ?? 0);
      if (sortField === "timestamp") cmp = a.timestamp.localeCompare(b.timestamp);
      return sortAsc ? cmp : -cmp;
    });
  }, [result.entries, sectorFilter, regionFilter, sortField, sortAsc]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  if (!result.connected || result.entries.length === 0) {
    return (
      <div className="space-y-8">
        <div className="relative overflow-hidden rounded-[28px] border border-[#E2E6EC] bg-gradient-to-br from-white via-[#F6F8FC] to-[#EEF2F8] p-8 sm:p-12">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EE] bg-white px-3.5 py-1 text-xs font-medium text-[#3C5068]">
                <Info className="h-3.5 w-3.5 text-[#2F6BDB]" strokeWidth={1.7} aria-hidden="true" />
                Data feed awaiting provider connection
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0B1730]">
                Market Insights
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#4A5668]">
                {result.notice ??
                  "No licensed market-data provider is currently connected. Benchmark references and index tables will populate automatically once provider licensing and attribution rules are approved."}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 self-start items-center justify-center rounded-full bg-[#0B1730] px-6 py-3 text-xs font-medium text-white hover:bg-[#17284A]"
            >
              Submit a Commercial Enquiry
            </Link>
          </div>

          <div className="mt-10 pt-8 border-t border-[#E2E6EC]">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#3C5068] mb-4">
              Planned Content Modules
            </p>
            <div className="flex flex-wrap gap-2.5">
              {cardLabels.map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-[#E2E6EC] bg-white px-4 py-1.5 text-xs font-medium text-[#4A5668]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {result.isSampleData && (
        <div
          role="alert"
          className="rounded-[18px] border border-[#2F6BDB]/35 bg-[#DCE8FF]/45 px-5 py-3.5 text-xs sm:text-sm font-medium text-[#0B1730]"
        >
          SAMPLE DATA — Development fixture mode is enabled. Figures shown below
          are illustrative placeholders only, not live commodity quotes.
        </div>
      )}

      {/* Filter Bar (collapsible on mobile) */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setFiltersOpen((prev) => !prev)}
          aria-expanded={filtersOpen}
          className="inline-flex sm:hidden items-center gap-2 rounded-full border border-[#E2E6EC] bg-white px-4 py-2 text-xs font-medium text-[#0B1730]"
        >
          <Filter className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
          Filter benchmarks
        </button>

        <div
          className={cn(
            "flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
            filtersOpen ? "flex" : "hidden sm:flex"
          )}
        >
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Sector filter">
            {SECTORS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSectorFilter(s)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  sectorFilter === s
                    ? "bg-[#0B1730] text-white"
                    : "border border-[#E2E6EC] bg-white text-[#4A5668] hover:text-[#0B1730]"
                )}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="region-select" className="text-xs text-[#4A5668]">
              Region:
            </label>
            <select
              id="region-select"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="rounded-full border border-[#E2E6EC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0B1730] focus:border-[#2F6BDB] focus:outline-none"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Benchmark Tiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="relative overflow-hidden rounded-[24px] border border-[#E2E6EC] bg-white p-6 flex flex-col justify-between gap-5"
          >
            {item.isSample && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 rounded bg-[#DCE8FF] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#2F6BDB]"
              >
                Sample Data
              </span>
            )}
            <div className="space-y-1.5 pr-16">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#3C5068]">
                {item.sector} · {item.delayStatus}
              </p>
              <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#0B1730]">
                {item.benchmark}
              </h3>
            </div>

            <div>
              <p className="font-display text-3xl font-medium tracking-[-0.03em] text-[#0B1730] tabular-nums">
                {item.currency} {item.value.toFixed(2)}
                <span className="ml-1.5 text-xs font-normal text-[#4A5668]">
                  / {item.unit}
                </span>
              </p>
              <p className="mt-1 text-xs text-[#4A5668]">{item.deliveryBasis}</p>
            </div>

            <div className="pt-4 border-t border-[#E2E6EC] space-y-1 text-[11.5px] text-[#4A5668]">
              <p>Source: {item.source}</p>
              <p>
                Updated: {formatDisplayDate(item.timestamp)} ({item.timezone})
              </p>
              <Link
                href={item.methodologyUrl}
                className="inline-flex items-center gap-1 text-[#2F6BDB] hover:underline pt-1"
              >
                Methodology
                <ExternalLink className="h-3 w-3" strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Sortable Reference Table */}
      <div className="overflow-x-auto rounded-[24px] border border-[#E2E6EC] bg-white">
        <table className="w-full min-w-[760px] text-left border-collapse">
          <caption className="px-6 py-4 text-left text-xs text-[#4A5668] border-b border-[#E2E6EC]">
            Reference data may be delayed or indicative. Confirm all transaction prices directly with counterparties.
          </caption>
          <thead className="bg-[#EEF1F5]/70 text-[11px] font-medium uppercase tracking-[0.12em] text-[#3C5068]">
            <tr>
              <th className="px-6 py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSort("benchmark")}
                  className="inline-flex items-center gap-1 cursor-pointer hover:text-[#0B1730]"
                >
                  Benchmark <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                </button>
              </th>
              <th className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSort("value")}
                  className="inline-flex items-center gap-1 cursor-pointer hover:text-[#0B1730]"
                >
                  Value <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                </button>
              </th>
              <th className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSort("change")}
                  className="inline-flex items-center gap-1 cursor-pointer hover:text-[#0B1730]"
                >
                  Change <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                </button>
              </th>
              <th className="px-4 py-3.5">Unit / Currency</th>
              <th className="px-4 py-3.5">Source</th>
              <th className="px-6 py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSort("timestamp")}
                  className="inline-flex items-center gap-1 cursor-pointer hover:text-[#0B1730]"
                >
                  Timestamp <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E6EC] text-sm">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[#F8F7F4]/80 transition-colors">
                <td className="px-6 py-4 font-medium text-[#0B1730]">
                  {item.benchmark}
                </td>
                <td className="px-4 py-4 tabular-nums text-[#0B1730]">
                  {item.value.toFixed(2)}
                </td>
                <td className="px-4 py-4 tabular-nums text-[#4A5668]">
                  {item.change === null ? "—" : `${item.change >= 0 ? "+" : ""}${item.change.toFixed(2)}%`}
                </td>
                <td className="px-4 py-4 text-[#4A5668]">
                  {item.currency} / {item.unit}
                </td>
                <td className="px-4 py-4 text-[#4A5668]">{item.source}</td>
                <td className="px-6 py-4 text-[#4A5668] tabular-nums">
                  {formatDisplayDate(item.timestamp)} ({item.delayStatus})
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
