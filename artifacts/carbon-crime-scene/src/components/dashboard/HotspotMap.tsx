import { Facility, mapPositions } from "@/data/mockData";
import { useLocation } from "wouter";

const glowFor = (severity: string) => {
  switch (severity) {
    case "Critical":
      return "bg-destructive shadow-[0_0_18px_4px_rgba(215,38,56,0.85)]";
    case "High":
      return "bg-destructive shadow-[0_0_14px_3px_rgba(215,38,56,0.65)]";
    case "Medium":
      return "bg-chart-2 shadow-[0_0_12px_3px_rgba(255,122,0,0.6)]";
    case "Low":
      return "bg-chart-3 shadow-[0_0_10px_2px_rgba(255,209,102,0.55)]";
    default:
      return "bg-muted";
  }
};

export function HotspotMap({ facilities }: { facilities: Facility[] }) {
  const [, setLocation] = useLocation();

  return (
    <div className="relative w-full h-[600px] bg-[#050505] rounded-xl border border-border/60 overflow-hidden">
      {/* Map grid backdrop */}
      <div className="absolute inset-0 grid-overlay opacity-25" />
      {/* Subtle world-like horizontal latitude bands */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute left-0 right-0 border-t border-border/20"
            style={{ top: `${(i + 1) * 14}%` }}
          />
        ))}
      </div>
      {/* Radar rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {[180, 320, 460].map((s) => (
          <div
            key={s}
            className="absolute rounded-full border border-primary/10"
            style={{
              width: s,
              height: s,
              left: -s / 2,
              top: -s / 2,
            }}
          />
        ))}
      </div>
      {/* Scanning bar */}
      <div className="scanner-bar" />

      {facilities.map((f) => {
        const pos = mapPositions[f.id] ?? { x: 50, y: 50 };
        return (
          <button
            key={f.id}
            onClick={() => setLocation(`/case/${f.id}`)}
            className="absolute group"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            aria-label={`Open case file for ${f.name}`}
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              <span
                className={`block w-3 h-3 rounded-full ${glowFor(f.severity)}`}
              />
              {(f.severity === "Critical" || f.severity === "High") && (
                <span
                  className={`absolute inset-0 rounded-full animate-ping opacity-70 ${
                    f.severity === "Critical" ? "bg-destructive" : "bg-destructive/70"
                  }`}
                />
              )}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 hidden group-hover:block w-56 bg-background/95 border border-border rounded-md p-3 shadow-xl z-20 pointer-events-none">
                <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-1">
                  {f.id}
                </div>
                <div className="font-semibold text-sm">{f.name}</div>
                <div className="text-xs text-muted-foreground mb-2">
                  {f.type} · {f.country}
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                  <span className="text-muted-foreground">Anomaly</span>
                  <span className="text-primary font-bold">{f.anomalyScore}</span>
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest mt-1">
                  <span className="text-muted-foreground">Severity</span>
                  <span className="text-foreground">{f.severity}</span>
                </div>
              </div>
              <div className="absolute top-3 left-3 font-mono text-[9px] uppercase tracking-widest text-muted-foreground/80 whitespace-nowrap pointer-events-none">
                {f.name.split(" ")[0]}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
