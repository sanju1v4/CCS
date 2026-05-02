import { Incident, POSSIBLE_CAUSES } from "@/data/mockData";

export function PossibleExplanations({ incident }: { incident: Incident }) {
  return (
    <div className="rounded-lg border border-border/60 bg-card/40 backdrop-blur p-6">
      <div className="mb-4">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-1">
          POSSIBLE EXPLANATIONS
        </div>
        <h2 className="text-xl font-semibold">Investigative Hypotheses</h2>
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {POSSIBLE_CAUSES.map((c) => {
          const active = c === incident.possibleCause;
          return (
            <span
              key={c}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider border rounded-full transition-colors ${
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
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/80">
        These are hypotheses for investigation, not final conclusions.
      </p>
    </div>
  );
}
