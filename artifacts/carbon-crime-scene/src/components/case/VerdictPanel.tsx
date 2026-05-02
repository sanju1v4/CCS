import { Confidence, Incident } from "@/data/mockData";
import { motion } from "framer-motion";

const causes = [
  "Production ramp-up",
  "Possible flaring",
  "Waste heat leakage",
  "Irregular night operations",
  "Equipment stress",
  "Unverified operational event",
];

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
        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground border border-border/60 px-2 py-1">
          CASE {incident.id.toUpperCase()}
        </div>
      </div>

      <div className="mb-6 relative">
        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
          Possible Explanations
        </div>
        <div className="flex flex-wrap gap-2">
          {causes.map((c) => {
            const active = c === incident.possibleCause;
            return (
              <span
                key={c}
                className={`px-3 py-1 text-xs font-mono uppercase tracking-wider border rounded-full transition-colors ${
                  active
                    ? "border-primary text-primary bg-primary/10 shadow-[0_0_10px_rgba(255,122,0,0.4)]"
                    : "border-border/60 text-muted-foreground"
                }`}
              >
                {c}
              </span>
            );
          })}
        </div>
      </div>

      <div className="relative">
        <div className="flex items-center justify-between mb-2">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Confidence Meter
          </div>
          <div className="font-mono text-xs text-foreground">{incident.confidence}</div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {(["Low", "Medium", "High"] as Confidence[]).map((c) => {
            const filled = confLevel[c] <= confLevel[incident.confidence];
            return (
              <motion.div
                key={c}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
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
    </div>
  );
}
