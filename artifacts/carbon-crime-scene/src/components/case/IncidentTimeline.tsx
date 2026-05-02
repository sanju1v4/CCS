import { motion } from "framer-motion";

export function IncidentTimeline({ events }: { events: string[] }) {
  return (
    <div className="rounded-lg border border-border/60 bg-card/40 backdrop-blur p-6">
      <div className="mb-5">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-1">
          INCIDENT TIMELINE
        </div>
        <h2 className="text-xl font-semibold">Chronology of Anomalies</h2>
      </div>

      <ol className="relative border-l border-border/60 ml-3 space-y-4">
        {events.map((e, i) => {
          const isLast = i === events.length - 1;
          return (
            <motion.li
              key={`${i}-${e}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="pl-6 relative"
            >
              <span
                className={`absolute -left-[7px] top-1.5 w-3 h-3 rounded-full ${
                  isLast
                    ? "bg-destructive shadow-[0_0_10px_rgba(215,38,56,0.8)]"
                    : i === events.length - 2
                    ? "bg-chart-2"
                    : "bg-muted-foreground"
                }`}
              />
              <div
                className={`p-3 rounded-md border ${
                  isLast
                    ? "border-destructive/60 bg-destructive/10"
                    : "border-border bg-card"
                } flex items-center justify-between gap-4`}
              >
                <div className="text-sm text-foreground/90">{e}</div>
                <div className="font-mono text-[10px] text-muted-foreground/70 shrink-0">
                  LOG-{(i + 1).toString().padStart(3, "0")}
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
