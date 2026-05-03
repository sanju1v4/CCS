import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LeafletMap } from "@/components/dashboard/LeafletMap";
import { RealDataRoadmap } from "@/components/dashboard/RealDataRoadmap";
import { CaseFeed } from "@/components/dashboard/CaseFeed";
import { facilities, incidents } from "@/data/mockData";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Crosshair, Radar, ArrowRight } from "lucide-react";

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

type ScanState = "idle" | "scanning" | "revealed";

export default function HotspotRadar() {
  const [filter, setFilter] = useState("All");
  const [scanState, setScanState] = useState<ScanState>("idle");
  const [progress, setProgress] = useState(0);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  // Top 3 most suspicious facilities by anomaly score
  const top3 = useMemo(
    () =>
      [...filteredFacilities]
        .sort((a, b) => b.anomalyScore - a.anomalyScore)
        .slice(0, 3),
    [filteredFacilities],
  );

  const top3Ids = scanState === "revealed" ? top3.map((f) => f.id) : [];

  const handleScan = () => {
    if (scanState === "scanning") return;
    if (tickRef.current) clearInterval(tickRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setScanState("scanning");
    setProgress(0);
    const start = Date.now();
    const DURATION = 3000;
    tickRef.current = setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / DURATION) * 100);
      setProgress(p);
      if (p >= 100 && tickRef.current) clearInterval(tickRef.current);
    }, 60);
    timeoutRef.current = setTimeout(() => {
      setScanState("revealed");
      setProgress(100);
    }, DURATION);
  };

  const handleReset = () => {
    if (tickRef.current) clearInterval(tickRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setScanState("idle");
    setProgress(0);
  };

  useEffect(
    () => () => {
      if (tickRef.current) clearInterval(tickRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  // Reset reveal state when filter changes
  useEffect(() => {
    handleReset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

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
          className="mb-6 flex items-end justify-between flex-wrap gap-4"
        >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary mb-2">
              LIVE FORENSIC FEED · {filteredFacilities.length} FACILITIES
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-[-0.035em] leading-none">
              Hotspot <span className="display italic text-primary">Radar</span>
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Industrial facilities with suspicious thermal activity, ranked by anomaly score.
            </p>
          </div>

          {/* SCAN BUTTON */}
          <ScanButton
            state={scanState}
            progress={progress}
            onScan={handleScan}
            onReset={handleReset}
          />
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
          <div className="lg:col-span-2 relative">
            <LeafletMap
              facilities={filteredFacilities}
              scanning={scanState === "scanning"}
              highlightIds={top3Ids}
            />

            {/* Scan progress strip */}
            <AnimatePresence>
              {scanState !== "idle" && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-4 right-4 top-4 z-30 pointer-events-none"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-1.5">
                    <span>
                      {scanState === "scanning"
                        ? "SCANNING THERMAL ANOMALIES"
                        : "SCAN COMPLETE · TOP 3 LOCKED"}
                    </span>
                    <span className="text-primary">{Math.round(progress)}%</span>
                  </div>
                  <div className="h-0.5 bg-border/60 overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      style={{ boxShadow: "0 0 10px rgba(255,122,0,0.8)" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ ease: "linear", duration: 0.06 }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <aside className="rounded-xl border border-border/60 bg-card/40 backdrop-blur p-4 max-h-[600px] overflow-y-auto">
            <AnimatePresence mode="wait">
              {scanState === "revealed" ? (
                <motion.div
                  key="top3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                        TOP 3 SUSPICIOUS FACILITIES
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Ranked by anomaly score
                      </div>
                    </div>
                    <button
                      onClick={handleReset}
                      className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
                    >
                      Reset
                    </button>
                  </div>

                  <div className="space-y-3">
                    {top3.map((f, i) => {
                      const incident = incidents.find((x) => x.facilityId === f.id);
                      return (
                        <motion.div
                          key={f.id}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.15 + i * 0.18,
                            type: "spring",
                            stiffness: 220,
                            damping: 22,
                          }}
                        >
                          <Link href={`/case/${f.id}`}>
                            <div className="group relative p-4 border border-primary/30 bg-gradient-to-br from-card/60 to-background/40 backdrop-blur hover:border-primary hover:shadow-[0_0_24px_rgba(255,122,0,0.3)] transition-all cursor-pointer">
                              <div
                                className="absolute -left-px top-0 bottom-0 w-1"
                                style={{
                                  background:
                                    f.severity === "Critical"
                                      ? "linear-gradient(180deg,#D72638,#FF7A00)"
                                      : f.severity === "High"
                                      ? "linear-gradient(180deg,#FF7A00,#D72638)"
                                      : "linear-gradient(180deg,#FFD166,#FF7A00)",
                                  boxShadow: "0 0 12px rgba(255,122,0,0.6)",
                                }}
                              />
                              <div className="flex items-start gap-3">
                                <div className="font-mono text-3xl font-bold text-primary leading-none w-10 shrink-0">
                                  {String(i + 1).padStart(2, "0")}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground mb-0.5">
                                    {incident?.caseNumber ?? f.id} ·{" "}
                                    {f.severity.toUpperCase()}
                                  </div>
                                  <div className="font-semibold text-base group-hover:text-primary transition-colors leading-tight">
                                    {f.name}
                                  </div>
                                  <div className="font-mono text-[10px] text-muted-foreground mt-1">
                                    {f.type} · {f.country}
                                  </div>
                                </div>
                                <div className="text-right shrink-0">
                                  <div className="font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
                                    Anomaly
                                  </div>
                                  <motion.div
                                    initial={{ scale: 0.4, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{
                                      delay: 0.3 + i * 0.18,
                                      type: "spring",
                                      stiffness: 260,
                                      damping: 14,
                                    }}
                                    className="font-mono text-2xl font-bold text-primary leading-none"
                                    style={{
                                      textShadow: "0 0 12px rgba(255,122,0,0.6)",
                                    }}
                                  >
                                    {f.anomalyScore}
                                  </motion.div>
                                  <div className="font-mono text-[8px] text-muted-foreground">
                                    /100
                                  </div>
                                </div>
                              </div>
                              <div className="mt-3 pt-3 border-t border-border/40 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                                <span className="text-muted-foreground">
                                  {incident?.title ?? "Awaiting analyst review"}
                                </span>
                                <span className="text-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                                  Investigate <ArrowRight className="w-3 h-3" />
                                </span>
                              </div>
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="feed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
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
                </motion.div>
              )}
            </AnimatePresence>
          </aside>
        </div>

        <div className="mt-10">
          <RealDataRoadmap />
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ScanButton({
  state,
  progress,
  onScan,
  onReset,
}: {
  state: ScanState;
  progress: number;
  onScan: () => void;
  onReset: () => void;
}) {
  if (state === "scanning") {
    return (
      <div className="relative inline-flex items-center gap-3 px-5 py-3 border border-primary/60 bg-primary/10 font-mono uppercase tracking-[0.25em] text-xs text-primary overflow-hidden">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        >
          <Radar className="w-4 h-4" />
        </motion.span>
        <span>Scanning · {Math.round(progress)}%</span>
        <div
          className="absolute left-0 bottom-0 h-0.5 bg-primary"
          style={{
            width: `${progress}%`,
            boxShadow: "0 0 10px rgba(255,122,0,0.9)",
          }}
        />
      </div>
    );
  }
  if (state === "revealed") {
    return (
      <button
        onClick={onReset}
        className="inline-flex items-center gap-2 px-5 py-3 border border-border hover:border-primary text-foreground hover:text-primary font-mono uppercase tracking-[0.25em] text-xs transition-colors"
      >
        <Crosshair className="w-4 h-4" /> Re-Scan
      </button>
    );
  }
  return (
    <button
      onClick={onScan}
      className="group inline-flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground font-mono uppercase tracking-[0.25em] text-xs hover:bg-primary/90 transition-all shadow-[0_0_24px_rgba(255,122,0,0.45)] hover:shadow-[0_0_32px_rgba(255,122,0,0.7)]"
    >
      <Radar className="w-4 h-4 group-hover:rotate-12 transition-transform" />
      Scan Facilities
    </button>
  );
}
