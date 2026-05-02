import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HotspotMap } from "@/components/dashboard/HotspotMap";
import { CaseFeed } from "@/components/dashboard/CaseFeed";
import { facilities, incidents } from "@/data/mockData";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const TYPES = [
  "All",
  "Refinery",
  "Power Plant",
  "Cement Plant",
  "Steel Plant",
  "Port",
  "Data Center",
  "Oil & Gas",
];

const legend: { label: string; cls: string }[] = [
  { label: "Low", cls: "bg-chart-3 shadow-[0_0_6px_rgba(255,209,102,0.6)]" },
  { label: "Medium", cls: "bg-chart-2 shadow-[0_0_6px_rgba(255,122,0,0.6)]" },
  { label: "High", cls: "bg-destructive shadow-[0_0_6px_rgba(215,38,56,0.6)]" },
  { label: "Critical", cls: "bg-destructive shadow-[0_0_10px_rgba(215,38,56,0.9)] animate-pulse" },
];

export default function HotspotRadar() {
  const [filter, setFilter] = useState("All");

  const filteredFacilities = useMemo(
    () =>
      filter === "All" ? facilities : facilities.filter((f) => f.type === filter),
    [filter],
  );

  const filteredIncidents = useMemo(() => {
    const ids = new Set(filteredFacilities.map((f) => f.id));
    return incidents
      .filter((i) => ids.has(i.facilityId))
      .sort((a, b) => b.anomalyScore - a.anomalyScore);
  }, [filteredFacilities]);

  const stats = [
    { label: "Active cases", value: incidents.length },
    {
      label: "Critical sites",
      value: facilities.filter((f) => f.severity === "Critical").length,
    },
    {
      label: "Avg anomaly score",
      value: Math.round(
        facilities.reduce((s, f) => s + f.anomalyScore, 0) / facilities.length,
      ),
    },
    { label: "Facilities monitored", value: facilities.length },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative">
      
      <Navbar />

      <main className="flex-1 container max-w-screen-2xl mx-auto px-4 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary mb-2">
            LIVE FORENSIC FEED · {filteredFacilities.length} FACILITIES
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-[-0.035em] leading-none">
            Hotspot <span className="display italic text-primary">Radar</span>
          </h1>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            Industrial facilities with suspicious thermal activity, ranked by anomaly score.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/50 border border-border/60 mb-6">
          {stats.map((s) => (
            <div key={s.label} className="bg-background/80 backdrop-blur p-4">
              <div className="font-mono text-3xl font-bold text-primary">{s.value}</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Filters & legend */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
          <div className="flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-3 py-1.5 text-xs font-mono uppercase tracking-widest border transition-colors ${
                  filter === t
                    ? "border-primary text-primary bg-primary/10 shadow-[0_0_10px_rgba(255,122,0,0.3)]"
                    : "border-border/60 text-muted-foreground hover:text-foreground hover:border-border"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 px-3 py-2 border border-border/60 bg-card/40">
            {legend.map((l) => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-full ${l.cls}`} />
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {l.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <HotspotMap facilities={filteredFacilities} />
          </div>
          <aside className="rounded-xl border border-border/60 bg-card/40 backdrop-blur p-4 max-h-[600px] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 sticky top-0 bg-card/80 backdrop-blur py-2 z-10">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                  CASE FEED
                </div>
                <div className="text-sm text-muted-foreground">
                  {filteredIncidents.length} recent incidents
                </div>
              </div>
              <div className="w-2 h-2 rounded-full bg-destructive animate-pulse shadow-[0_0_8px_rgba(215,38,56,0.8)]" />
            </div>
            <CaseFeed incidents={filteredIncidents.slice(0, 8)} />
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
