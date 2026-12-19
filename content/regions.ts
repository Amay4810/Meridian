import type { RegionMarker } from "./schemas";

/**
 * Regional activity verification registry.
 *
 * CRITICAL SAFEGUARD:
 * Only set `verified: true` once Meridian confirms verifiable commercial activity
 * in that region. Never mark representative offices, owned assets, warehouses,
 * ports, or permanent operations unless confirmed and documented.
 */
export const REGIONS: RegionMarker[] = [
  {
    id: "dubai-hq",
    name: "Dubai, United Arab Emirates (HQ)",
    kind: "hq",
    verified: true,
    coordinates: [55.2708, 25.2048],
    countryIsoNumeric: ["784"],
    summary:
      "Headquarters of Meridian Global Resources L.L.C-FZ, positioned within a major international centre for trade, finance, shipping and commercial exchange.",
  },
  {
    id: "middle-east",
    name: "Middle East",
    kind: "region",
    verified: false,
    countryIsoNumeric: [
      "682",
      "634",
      "512",
      "414",
      "048",
      "400",
      "368",
      "792",
      "818",
      "422",
      "376",
    ],
    summary:
      "Commercial focus region. Map highlight remains off until verified commercial activity is confirmed in content/regions.ts.",
  },
  {
    id: "africa",
    name: "Africa",
    kind: "region",
    verified: false,
    countryIsoNumeric: [
      "504",
      "012",
      "788",
      "434",
      "566",
      "288",
      "404",
      "834",
      "710",
      "231",
      "180",
      "894",
      "024",
      "384",
      "686",
      "508",
      "516",
      "072",
      "716",
      "800",
      "324",
      "120",
      "450",
    ],
    summary:
      "Commercial focus region. Map highlight remains off until verified commercial activity is confirmed in content/regions.ts.",
  },
  {
    id: "asia",
    name: "Asia",
    kind: "region",
    verified: false,
    countryIsoNumeric: [
      "356",
      "156",
      "392",
      "410",
      "360",
      "458",
      "702",
      "764",
      "704",
      "608",
      "586",
      "050",
      "144",
      "398",
      "860",
    ],
    summary:
      "Commercial focus region. Map highlight remains off until verified commercial activity is confirmed in content/regions.ts.",
  },
  {
    id: "europe",
    name: "Europe",
    kind: "region",
    verified: false,
    countryIsoNumeric: [
      "276",
      "250",
      "826",
      "380",
      "724",
      "528",
      "056",
      "756",
      "040",
      "616",
      "642",
      "300",
      "620",
      "752",
      "578",
      "208",
      "246",
      "372",
      "100",
      "203",
      "348",
    ],
    summary:
      "Commercial focus region. Map highlight remains off until verified commercial activity is confirmed in content/regions.ts.",
  },
];

export function getVerifiedRegions(): RegionMarker[] {
  return REGIONS.filter((region) => region.verified);
}

export function getVerifiedCountryCodes(): Set<string> {
  const codes = new Set<string>();
  for (const region of REGIONS) {
    if (region.verified && region.countryIsoNumeric) {
      for (const code of region.countryIsoNumeric) {
        codes.add(code);
      }
    }
  }
  return codes;
}
