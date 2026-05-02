import { motion } from "framer-motion";

const events = [
  { date: "Mar 12", label: "Baseline thermal increase detected", tone: "muted" },
  { date: "Mar 14", label: "Repeated night-time anomaly", tone: "warn" },
  { date: "Mar 16", label: "Abnormal peak activity", tone: "warn" },
  { date: "Mar 18", label: "Sustained elevated output", tone: "alert" },
  { date: "Mar 20", label: "Alert escalated to investigation", tone: "alert" },
];

const toneMap: Record<string, string> = {
  muted: "border-border bg-card",
  warn: "border-chart-2/60 bg-chart-2/10",
  alert: "border-destructive/70 bg-destructive/15 shadow-[0_0_12px_rgba(215,38,56,0.3)]",
};

const dotMap: Record<string, string> = {
  muted: "bg-muted-foreground",
  warn: "bg-chart-2 shadow-[0_0_8px_rgba(255,122,0,0.7)]",
  alert: "bg-destructive shadow-[0_0_10px_rgba(215,38,56,0.9)]",
};

export function IncidentTimeline() {
  return (
    <div className="rounded-lg border border-border/60 bg-card/40 backdrop-blur p-6">
      <div className="mb-5">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-1">
          INCIDENT TIMELINE
        </div>
        <h2 className="text-xl font-semibold">Chronology of Anomalies</h2>
      </div>

      <ol className="relative border-l border-border/60 ml-3 space-y-5">
        {events.map((e, i) => (
          <motion.li
            key={e.date}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="pl-6 relative"
          >
            <span
              className={`absolute -left-[7px] top-1.5 w-3 h-3 rounded-full ${dotMap[e.tone]}`}
            />
            <div
              className={`p-3 rounded-md border ${toneMap[e.tone]} flex items-center justify-between gap-4`}
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {e.date}
                </div>
                <div className="text-sm text-foreground/90">{e.label}</div>
              </div>
              <div className="font-mono text-[10px] text-muted-foreground/70">
                LOG-{(i + 1).toString().padStart(3, "0")}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
