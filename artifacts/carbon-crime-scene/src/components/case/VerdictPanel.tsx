import { Confidence, Incident } from "@/data/mockData";
import { motion } from "framer-motion";
import { SeverityBadge } from "@/components/ui/SeverityBadge";

const confLevel: Record<Confidence, number> = { Low: 1, Medium: 2, High: 3 };

export function VerdictPanel({ incident }: { incident: Incident }) {
  return (
    <div className="rounded-lg border border-destructive/40 bg-gradient-to-br from-destructive/10 via-card/50 to-card/40 backdrop-blur p-6 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-destructive/10 blur-3xl pointer-events-none" />

      <div className="flex items-start justify-between mb-5 relative">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-destructive mb-1">
            CLASSIFIED · PRELIMINARY VERDICT
          </div>
          <h2 className="text-2xl font-semibold">{incident.verdict}</h2>
        </div>
        <SeverityBadge severity={incident.severity} />
      </div>

      <p className="text-sm text-foreground/80 leading-relaxed mb-6 relative">
        Based on the simulated thermal trend, this case is classified as{" "}
        <span className="text-foreground font-semibold">
          {incident.verdict.toLowerCase()}
        </span>{" "}
        and requires further review.
      </p>

      <div className="space-y-4 relative">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Anomaly Score
            </div>
            <div className="font-mono text-xs text-foreground">
              {incident.anomalyScore} / 100
            </div>
          </div>
          <div className="w-full h-2 bg-secondary rounded-sm overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${incident.anomalyScore}%` }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-chart-3 via-chart-2 to-destructive shadow-[0_0_10px_rgba(215,38,56,0.5)]"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Confidence Meter
            </div>
            <div className="font-mono text-xs text-foreground">
              {incident.confidence}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(["Low", "Medium", "High"] as Confidence[]).map((c) => {
              const filled = confLevel[c] <= confLevel[incident.confidence];
              return (
                <div
                  key={c}
                  className={`h-2 rounded-sm ${
                    filled
                      ? c === "High"
                        ? "bg-destructive shadow-[0_0_10px_rgba(215,38,56,0.6)]"
                        : c === "Medium"
                        ? "bg-chart-2"
                        : "bg-chart-3"
                      : "bg-secondary"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground border border-border/60 px-2 py-1 inline-block">
          {incident.caseNumber}
        </div>
      </div>
    </div>
  );
}
