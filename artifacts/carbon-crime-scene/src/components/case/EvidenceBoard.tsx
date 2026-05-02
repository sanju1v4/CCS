import { Confidence, Facility, Incident } from "@/data/mockData";
import { motion } from "framer-motion";
import { useState } from "react";

const confidenceMap: Record<Confidence, { value: number; color: string }> = {
  Low: { value: 33, color: "bg-chart-3" },
  Medium: { value: 66, color: "bg-chart-2" },
  High: { value: 95, color: "bg-destructive" },
};

const beforeBg =
  "radial-gradient(circle at 45% 50%, rgba(255,122,0,0.22), transparent 18%), radial-gradient(circle at 68% 35%, rgba(215,38,56,0.15), transparent 14%), linear-gradient(135deg, #1E232A, #0B0B0D)";

const afterBg =
  "radial-gradient(circle at 50% 45%, rgba(255,209,102,0.95), transparent 12%), radial-gradient(circle at 62% 60%, rgba(255,122,0,0.8), transparent 18%), radial-gradient(circle at 35% 62%, rgba(215,38,56,0.55), transparent 16%), linear-gradient(135deg, #1E232A, #0B0B0D)";

export function EvidenceBoard({
  incident,
  facility,
}: {
  incident: Incident;
  facility: Facility;
}) {
  const [slider, setSlider] = useState(50);
  const conf = confidenceMap[incident.confidence];

  return (
    <div className="rounded-lg border border-border/60 bg-card/40 backdrop-blur p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-1">
            EVIDENCE BOARD · EXHIBIT {incident.id.toUpperCase()}
          </div>
          <h2 className="text-xl font-semibold">Thermal Comparison</h2>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Evidence Confidence
          </span>
          <div className="w-32 h-1.5 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${conf.value}%` }}
              transition={{ duration: 0.8 }}
              className={`h-full ${conf.color}`}
            />
          </div>
          <span className="font-mono text-xs text-foreground">
            {incident.confidence}
          </span>
        </div>
      </div>

      {/* Comparison slider */}
      <div className="relative w-full aspect-[16/9] rounded-md overflow-hidden border border-border/60">
        <div className="absolute inset-0" style={{ background: beforeBg }} />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
        >
          <div className="absolute inset-0" style={{ background: afterBg }} />
        </div>

        <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest px-2 py-1 bg-background/70 border border-border/60 backdrop-blur">
          BEFORE · BASELINE · {facility.baselineTemp}°
        </div>
        <div className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-widest px-2 py-1 bg-destructive/20 border border-destructive/50 text-destructive backdrop-blur">
          AFTER · ANOMALY · {facility.currentTemp}°
        </div>

        {/* Center label */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/80 bg-background/60 backdrop-blur px-3 py-1 border border-primary/40">
            Thermal deviation detected
          </div>
        </div>

        <div
          className="absolute top-0 bottom-0 w-px bg-primary shadow-[0_0_12px_2px_rgba(255,122,0,0.7)] pointer-events-none"
          style={{ left: `${slider}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-background border border-primary flex items-center justify-center">
            <div className="w-1 h-3 bg-primary" />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={slider}
          onChange={(e) => setSlider(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          aria-label="Compare before and after"
        />

        <div className="absolute bottom-3 left-3 right-3 flex justify-between font-mono text-[10px] text-muted-foreground/80">
          <span>SWIR · BAND 7</span>
          <span>SCAN {incident.date}</span>
          <span>RES 30M</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="border-l-2 border-primary pl-3">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
            Evidence Notes
          </div>
          <p className="text-foreground/90 leading-relaxed">{incident.summary}</p>
        </div>
        <div className="border-l-2 border-border pl-3">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
            Suspected Cause
          </div>
          <p className="text-foreground/90">{incident.possibleCause}</p>
        </div>
        <div className="border-l-2 border-border pl-3">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
            Verdict
          </div>
          <p className="text-foreground/90">{incident.verdict}</p>
        </div>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70">
        Visuals are simulated SatVu-style thermal evidence for MVP demonstration.
      </p>
    </div>
  );
}
