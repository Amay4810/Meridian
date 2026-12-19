import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection, Geometry } from "geojson";
import worldAtlas from "world-atlas/countries-110m.json";
import { REGIONS, getVerifiedCountryCodes } from "@/content/regions";

export interface MapCountryPath {
  id: string;
  d: string;
  verified: boolean;
}

export interface MapProjectedMarker {
  id: string;
  name: string;
  kind: "hq" | "region";
  verified: boolean;
  x: number;
  y: number;
  summary: string;
}

export interface WorldMapData {
  width: number;
  height: number;
  spherePath: string;
  graticulePath: string;
  countries: MapCountryPath[];
  markers: MapProjectedMarker[];
}

let cachedMapData: WorldMapData | null = null;

/**
 * Generates geographically accurate Natural Earth SVG paths on the server.
 * Zero topojson/d3/atlas data is sent to the browser JS bundle.
 */
export function getWorldMapData(): WorldMapData {
  if (cachedMapData) return cachedMapData;

  const width = 1040;
  const height = 500;

  const topology = worldAtlas as unknown as Topology<{
    countries: GeometryCollection<{ name?: string }>;
  }>;

  const countriesGeo = feature(
    topology,
    topology.objects.countries
  ) as unknown as FeatureCollection<Geometry, { name?: string }>;

  // Filter Antarctica (ISO 010) for a cleaner corporate composition
  const filtered: FeatureCollection<Geometry, { name?: string }> = {
    type: "FeatureCollection",
    features: countriesGeo.features.filter((f) => String(f.id) !== "010"),
  };

  const projection = geoNaturalEarth1().fitExtent(
    [
      [12, 16],
      [width - 12, height - 16],
    ],
    filtered
  );

  const pathGenerator = geoPath(projection);
  const verifiedCodes = getVerifiedCountryCodes();

  const countries: MapCountryPath[] = [];
  for (const f of filtered.features) {
    const id = String(f.id ?? "").padStart(3, "0");
    const d = pathGenerator(f);
    if (!d) continue;
    countries.push({
      id,
      d,
      verified: verifiedCodes.has(id),
    });
  }

  const markers: MapProjectedMarker[] = [];
  for (const region of REGIONS) {
    if (!region.coordinates) continue;
    const projected = projection(region.coordinates);
    if (!projected) continue;
    markers.push({
      id: region.id,
      name: region.name,
      kind: region.kind,
      verified: region.verified,
      x: Math.round(projected[0] * 10) / 10,
      y: Math.round(projected[1] * 10) / 10,
      summary: region.summary,
    });
  }

  cachedMapData = {
    width,
    height,
    spherePath: pathGenerator({ type: "Sphere" }) || "",
    graticulePath: "",
    countries,
    markers,
  };

  return cachedMapData;
}
