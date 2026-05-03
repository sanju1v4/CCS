import { motion } from "framer-motion";
import { Satellite, Flame, Wind, Radar } from "lucide-react";

const sources = [
  {
    name: "Climate TRACE",
    role: "Emissions Context",
    icon: Wind,
    accent: "from-emerald-500/20 to-transparent",
    border: "border-emerald-500/30",
    dot: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]",
    body: "Independent, asset-level emissions inventory for every major facility on Earth. Used to anchor each Carbon Crime Scene case file with verified annual CO₂e estimates and operator metadata.",
    integration: [
      "Facility ID matching via name + lat/lng radius",
      "Annual CO₂e overlay on the case file header",
      "Sector benchmarks for severity calibration",
    ],
    url: "climatetrace.org",
  },
  {
    name: "NASA FIRMS",
    role: "Public Thermal Anomalies",
    icon: Flame,
    accent: "from-orange-500/20 to-transparent",
    border: "border-orange-500/30",
    dot: "bg-orange-400 shadow-[0_0_10px_rgba(251,146,60,0.7)]",
    body: "Free, near-real-time fire and thermal anomaly detections from MODIS and VIIRS. The fastest publicly available signal for new heat events.",
    integration: [
      "Hourly polling for hotspots within 5km of monitored facilities",
      "Auto-create Suspicious incidents when confidence ≥ nominal",
      "Render FIRMS detections as a toggleable map layer",
    ],
    url: "firms.modaps.eosdis.nasa.gov",
  },
  {
    name: "Carbon Mapper",
    role: "Methane / CO₂ Plume Evidence",
    icon: Wind,
    accent: "from-cyan-500/20 to-transparent",
    border: "border-cyan-500/30",
    dot: "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.7)]",
    body: "High-resolution methane and CO₂ super-emitter plume detections from airborne and satellite sensors (Tanager-1). Turns 'suspicious heat' into 'verified gas release'.",
    integration: [
      "Plume polygons rendered as Evidence Board exhibits",
      "Plume-to-facility attribution scoring",
      "Carbon Receipt upgrade: explicit CH₄/CO₂ mass-flux numbers",
    ],
    url: "carbonmapper.org",
  },
  {
    name: "SatVu",
    role: "High-Resolution Thermal Imagery",
    icon: Satellite,
    accent: "from-primary/20 to-transparent",
    border: "border-primary/40",
    dot: "bg-primary shadow-[0_0_12px_rgba(255,122,0,0.85)]",
    body: "Sub-daily, sub-10m mid-wave infrared imagery from a dedicated thermal-satellite constellation. The flagship signal — what every Carbon Crime Scene case is designed around.",
    integration: [
      "Per-facility scheduled tasking (day + night revisits)",
      "Before/after thermal frames in the Evidence Board",
      "Δ vs. baseline scoring → live Anomaly Score",
    ],
    url: "satellitevu.com",
  },
];

export function RealDataRoadmap() {
  return (
    <section className="rounded-xl border border-border/60 bg-card/30 backdrop-blur p-6 md:p-8 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="flex items-center gap-3 mb-4">
        <Radar className="w-4 h-4 text-primary" />
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
          REAL DATA ROADMAP
        </div>
      </div>
      <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] mb-3">
        From simulated evidence to <span className="display italic text-primary">live planetary telemetry.</span>
      </h2>
      <p className="text-sm md:text-base text-muted-foreground max-w-3xl mb-8 leading-relaxed">
        The current build uses simulated thermal data so the demo is deterministic. The
        architecture is intentionally shaped to drop in real, public, peer-reviewed climate
        observation feeds with no UI rework. Below is the production integration plan.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sources.map((s, i) => (
          <motion.article
            key={s.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`relative p-5 border ${s.border} bg-gradient-to-br ${s.accent} backdrop-blur hover:shadow-[0_0_24px_rgba(255,255,255,0.05)] transition-all overflow-hidden`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded border border-border/60 bg-background/60 flex items-center justify-center">
                  <s.icon className="w-4 h-4 text-foreground/90" />
                </div>
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
                    {s.role}
                  </div>
                  <div className="font-bold text-lg leading-none mt-1">{s.name}</div>
                </div>
              </div>
              <span className={`w-2 h-2 rounded-full ${s.dot}`} />
            </div>
            <p className="text-sm text-foreground/85 leading-relaxed mb-4">{s.body}</p>
            <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
              Integration
            </div>
            <ul className="space-y-1.5 mb-4">
              {s.integration.map((it) => (
                <li key={it} className="flex items-start gap-2 text-xs text-foreground/80 leading-relaxed">
                  <span className="text-primary mt-1">▸</span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
            <div className="font-mono text-[10px] tracking-widest text-muted-foreground border-t border-border/40 pt-3">
              {s.url}
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-px bg-border/40 border border-border/60">
        {[
          ["Phase 1", "FIRMS hotspot ingestion"],
          ["Phase 2", "Climate TRACE facility match"],
          ["Phase 3", "Carbon Mapper plume overlay"],
          ["Phase 4", "SatVu tasked thermal capture"],
        ].map(([k, v]) => (
          <div key={k} className="bg-background/80 backdrop-blur p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
              {k}
            </div>
            <div className="text-sm text-foreground/95 mt-1">{v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
