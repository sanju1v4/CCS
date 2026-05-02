import { Navbar } from "@/components/layout/Navbar";
import { mockFacilities, mockIncidents, Severity } from "@/data/mockData";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";

const SEV_FILTERS: Array<Severity | "all"> = ["all", "low", "medium", "high", "critical"];

export default function CaseFeedPage() {
  const [sev, setSev] = useState<Severity | "all">("all");
  const [q, setQ] = useState("");

  const incidents = useMemo(() => {
    return mockIncidents
      .filter((i) => (sev === "all" ? true : i.severity === sev))
      .filter((i) =>
        q.trim() === ""
          ? true
          : (i.title + i.summary + i.possibleCause).toLowerCase().includes(q.toLowerCase()),
      )
      .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }, [sev, q]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <div className="noise-overlay" />
      <Navbar />
      <main className="flex-1 container max-w-screen-xl mx-auto px-4 py-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary mb-2">
            EVIDENCE LEDGER · {mockIncidents.length} TOTAL CASES
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Case Feed</h1>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            Suspicion is not a verdict. Evidence is where it begins. Every entry below was flagged
            by automated thermal forensics and is awaiting analyst review.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-3 items-center mb-6">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search incidents, causes, or summaries..."
            className="flex-1 min-w-[240px] bg-card/40 border border-border/60 px-3 py-2 text-sm font-mono placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary"
          />
          <div className="flex gap-1">
            {SEV_FILTERS.map((s) => (
              <button
                key={s}
                onClick={() => setSev(s)}
                className={`px-3 py-2 text-xs font-mono uppercase tracking-widest border transition-colors ${
                  sev === s
                    ? "border-primary text-primary bg-primary/10"
                    : "border-border/60 text-muted-foreground hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {incidents.map((i, idx) => {
            const f = mockFacilities.find((f) => f.id === i.facilityId)!;
            return (
              <motion.div
                key={i.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                <Link href={`/case/${i.facilityId}`}>
                  <div className="group p-5 border border-border/60 bg-card/40 backdrop-blur hover:border-primary/60 hover:shadow-[0_0_20px_rgba(255,122,0,0.15)] transition-all cursor-pointer h-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {i.id.toUpperCase()} · {i.date.split("T")[0]}
                      </div>
                      <SeverityBadge severity={i.severity} />
                    </div>
                    <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                      {i.title}
                    </h3>
                    <div className="font-mono text-xs text-muted-foreground mb-3">
                      {f.name} · {f.type} · {f.country}
                    </div>
                    <p className="text-sm text-foreground/80 line-clamp-2 mb-4">{i.summary}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-border/40">
                      <div className="flex items-center gap-3">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          Anomaly
                        </div>
                        <div className="font-mono text-lg text-primary font-bold">
                          {i.anomalyScore}
                        </div>
                      </div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-foreground group-hover:text-primary transition-colors">
                        Investigate →
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
