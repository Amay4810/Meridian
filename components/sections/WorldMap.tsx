import { getWorldMapData } from "@/lib/world-map";
import { REGIONS, getSiteCopy } from "@/lib/content";
import { WorldMapClient } from "./WorldMapClient";

export function WorldMap() {
  const data = getWorldMapData();
  const copy = getSiteCopy();

  return (
    <WorldMapClient
      data={data}
      regions={REGIONS}
      note={copy.globalMarkets.mapNote}
    />
  );
}
