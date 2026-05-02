import { ThermalImage } from "@/components/ui/ThermalImage";
import { Confidence, Incident } from "@/data/mockData";
import { motion } from "framer-motion";
import { useState } from "react";

const confidenceMap: Record<Confidence, { value: number; color: string }> = {
  Low: { value: 33, color: "bg-chart-3" },
  Medium: { value: 66, color: "bg-chart-2" },
  High: { value: 95, color: "bg-destructive" },
};

export function EvidenceBoard({ incident }: { incident: Incident }) {
  const [slider, setSlider] = useState(50);
  const conf = confidenceMap[incident.confidence];

  return (
    <div className="rounded-lg border border-border/60 bg-card/40 backdrop-blur p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-1">
            EVIDENCE BOARD / EXHIBIT {incident.id.toUpperCase()}
          </div>
          <h2 className="text-xl font-semibold">Thermal Comparison</h2>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Confidence
          </span>
          <div className="w-32 h-1.5 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${conf.value}%` }}
              transition={{ duration: 0.8 }}
              className={`h-full ${conf.color}`}
            />
          </div>
          <span className="font-mono text-xs text-foreground">{incident.confidence}</span>
        </div>
      </div>

      {/* Comparison slider */}
      <div className="relative w-full aspect-[16/9] rounded-md overflow-hidden border border-border/60">
        <ThermalImage intensity="low" className="absolute inset-0 w-full h-full" />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
        >
          <ThermalImage intensity="high" className="absolute inset-0 w-full h-full" />
        </div>

        {/* labels */}
        <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest px-2 py-1 bg-background/70 border border-border/60 backdrop-blur">
          BEFORE · BASELINE
        </div>
        <div className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-widest px-2 py-1 bg-destructive/20 border border-destructive/50 text-destructive backdrop-blur">
          AFTER · ANOMALY
        </div>

        {/* slider handle */}
        <div
          className="absolute top-0 bottom-0 w-px bg-primary shadow-[0_0_12px_2px_rgba(255,122,0,0.7)] pointer-events-none"
          style={{ left: `${slider}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-background border border-primary flex items-center justify-center">
            <div className="w-1 h-3 bg-primary"></div>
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

        {/* coordinates ticker */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between font-mono text-[10px] text-muted-foreground/80">
          <span>SWIR · BAND 7</span>
          <span>SCAN {incident.date.split("T")[0]}</span>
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
    </div>
  );
}
