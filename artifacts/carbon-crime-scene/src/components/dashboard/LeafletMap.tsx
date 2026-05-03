import { Facility } from "@/data/mockData";
import { MapContainer, TileLayer, CircleMarker, Tooltip, Popup, useMap } from "react-leaflet";
import { useLocation } from "wouter";
import { useEffect, useMemo } from "react";
import "leaflet/dist/leaflet.css";

const sevColor = (s: string) => {
  switch (s) {
    case "Critical": return "#D72638";
    case "High":     return "#FF4757";
    case "Medium":   return "#FF7A00";
    case "Low":      return "#FFD166";
    default:         return "#888888";
  }
};
const sevRadius = (s: string) => {
  switch (s) {
    case "Critical": return 14;
    case "High":     return 12;
    case "Medium":   return 10;
    case "Low":      return 8;
    default:         return 8;
  }
};

function FitBounds({ facilities }: { facilities: Facility[] }) {
  const map = useMap();
  useEffect(() => {
    if (!facilities.length) return;
    const bounds = facilities.map((f) => [f.lat, f.lng]) as [number, number][];
    map.fitBounds(bounds, { padding: [60, 60], maxZoom: 4 });
  }, [facilities, map]);
  return null;
}

interface Props {
  facilities: Facility[];
  scanning?: boolean;
  highlightIds?: string[];
}

export function LeafletMap({ facilities, scanning = false, highlightIds = [] }: Props) {
  const [, setLocation] = useLocation();
  const highlightSet = useMemo(() => new Set(highlightIds), [highlightIds]);

  return (
    <div className="relative w-full h-[600px] rounded-xl border border-border/60 overflow-hidden bg-[#050505]">
      <MapContainer
        center={[20, 20]}
        zoom={2}
        minZoom={2}
        maxZoom={8}
        scrollWheelZoom={true}
        worldCopyJump={true}
        zoomControl={false}
        attributionControl={true}
        style={{ height: "100%", width: "100%", background: "#050505" }}
      >
        {/* Dark forensic basemap (CARTO Dark Matter via OpenStreetMap data) */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          subdomains={["a", "b", "c", "d"]}
        />
        {/* Labels overlay */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png"
          attribution=""
          subdomains={["a", "b", "c", "d"]}
          opacity={0.6}
        />

        <FitBounds facilities={facilities} />

        {facilities.map((f) => {
          const color = sevColor(f.severity);
          const r = sevRadius(f.severity);
          const isHi = highlightSet.has(f.id);

          return (
            <div key={f.id}>
              {/* Outer pulsing ring (uses CircleMarker as a halo) */}
              <CircleMarker
                center={[f.lat, f.lng]}
                radius={r + 8}
                pathOptions={{
                  color,
                  fillColor: color,
                  fillOpacity: 0.12,
                  weight: 1,
                  opacity: 0.55,
                  className: scanning || isHi ? "ccs-halo ccs-halo-strong" : "ccs-halo",
                }}
                interactive={false}
              />
              {isHi && (
                <CircleMarker
                  center={[f.lat, f.lng]}
                  radius={r + 16}
                  pathOptions={{
                    color: "#FF7A00",
                    fillColor: "transparent",
                    fillOpacity: 0,
                    weight: 2,
                    opacity: 0.9,
                    dashArray: "4 4",
                    className: "ccs-highlight-ring",
                  }}
                  interactive={false}
                />
              )}
              {/* Core marker */}
              <CircleMarker
                center={[f.lat, f.lng]}
                radius={r}
                pathOptions={{
                  color: "#fff",
                  weight: 1.5,
                  fillColor: color,
                  fillOpacity: 0.95,
                  className: "ccs-core",
                }}
                eventHandlers={{
                  click: () => setLocation(`/case/${f.id}`),
                }}
              >
                <Tooltip
                  direction="top"
                  offset={[0, -r - 4]}
                  opacity={1}
                  className="ccs-tooltip"
                >
                  <div className="font-mono text-[10px] uppercase tracking-widest text-primary">
                    {f.id}
                  </div>
                  <div className="font-semibold text-sm text-foreground">{f.name}</div>
                  <div className="font-mono text-[10px] text-muted-foreground">
                    {f.type} · {f.country}
                  </div>
                  <div className="font-mono text-[10px] mt-1">
                    Anomaly{" "}
                    <span className="text-primary font-bold">{f.anomalyScore}</span> ·{" "}
                    {f.severity}
                  </div>
                </Tooltip>
                <Popup className="ccs-popup">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-1">
                    {f.id}
                  </div>
                  <div className="font-semibold text-sm mb-1">{f.name}</div>
                  <div className="text-xs text-muted-foreground mb-2">
                    {f.type} · {f.city}, {f.country}
                  </div>
                  <button
                    onClick={() => setLocation(`/case/${f.id}`)}
                    className="block w-full text-center px-2 py-1 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-[10px] hover:bg-primary/90 transition-colors"
                  >
                    Open Case File →
                  </button>
                </Popup>
              </CircleMarker>
            </div>
          );
        })}
      </MapContainer>

      {/* Forensic HUD overlay */}
      <div className="pointer-events-none absolute top-3 left-3 z-[400] flex items-center gap-2 px-3 py-1.5 bg-black/70 border border-primary/40 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse shadow-[0_0_8px_rgba(215,38,56,0.9)]" />
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          OSM · DARK MATTER · LIVE
        </span>
      </div>

      {/* Crosshair corners */}
      {[
        "top-3 left-3 border-t-2 border-l-2",
        "top-3 right-3 border-t-2 border-r-2",
        "bottom-3 left-3 border-b-2 border-l-2",
        "bottom-3 right-3 border-b-2 border-r-2",
      ].map((cls) => (
        <div
          key={cls}
          className={`absolute w-6 h-6 border-primary/60 ${cls} z-[400] pointer-events-none`}
        />
      ))}

      {/* Scan sweep when scanning */}
      {scanning && <div className="ccs-leaflet-sweep" />}
    </div>
  );
}
