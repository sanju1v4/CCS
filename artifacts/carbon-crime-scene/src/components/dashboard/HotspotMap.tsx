import { Facility } from "@/data/mockData";
import { useLocation } from "wouter";

export function HotspotMap({ facilities }: { facilities: Facility[] }) {
  const [, setLocation] = useLocation();

  // Simple mapping from lat/lng to percentage for demo purposes.
  // Real app would use d3-geo or similar.
  const getPosition = (lat: number, lng: number) => {
    // very rough approximation for demo
    const y = 100 - ((lat + 90) / 180) * 100;
    const x = ((lng + 180) / 360) * 100;
    return { top: `${y}%`, left: `${x}%` };
  };

  const getGlowClass = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-destructive shadow-[0_0_15px_3px_rgba(215,38,56,0.8)] animate-pulse";
      case "high": return "bg-destructive/80 shadow-[0_0_10px_2px_rgba(215,38,56,0.6)]";
      case "medium": return "bg-chart-2/80 shadow-[0_0_8px_2px_rgba(255,122,0,0.5)]";
      case "low": return "bg-chart-3/80 shadow-[0_0_5px_1px_rgba(255,209,102,0.4)]";
      default: return "bg-muted";
    }
  };

  return (
    <div className="relative w-full h-[600px] bg-[#050505] rounded-xl border border-border overflow-hidden">
      <div className="grid-overlay opacity-20"></div>
      <div className="scanner-bar"></div>
      
      {facilities.map(f => {
        const pos = getPosition(f.lat, f.lng);
        return (
          <div
            key={f.id}
            className="absolute group cursor-pointer"
            style={pos}
            onClick={() => setLocation(`/case/${f.id}`)}
          >
            <div className={`w-3 h-3 rounded-full ${getGlowClass(f.severity)} relative -translate-x-1/2 -translate-y-1/2`}>
               {f.severity === 'critical' && (
                 <div className="absolute inset-0 rounded-full bg-destructive animate-ping opacity-75"></div>
               )}
            </div>
            
            <div className="absolute top-4 left-1/2 -translate-x-1/2 hidden group-hover:block w-48 bg-background border border-border rounded-md p-2 shadow-xl z-10 pointer-events-none">
              <div className="font-mono text-xs text-primary mb-1">{f.id}</div>
              <div className="font-bold text-sm">{f.name}</div>
              <div className="text-xs text-muted-foreground">{f.type} • {f.country}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}