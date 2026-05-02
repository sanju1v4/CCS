import { DISCLAIMER } from "@/data/mockData";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background/60 backdrop-blur">
      <div className="container max-w-screen-xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="font-mono font-bold tracking-tight text-foreground uppercase text-sm mb-1">
            CARBON<span className="text-primary">CRIME</span>SCENE
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Expose invisible emissions.
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
            Disclaimer
          </div>
          <p className="text-xs text-muted-foreground/80 leading-relaxed">{DISCLAIMER}</p>
        </div>
      </div>
      <div className="border-t border-border/40 py-4 px-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60 text-center">
        v0.1 · FORENSIC INTELLIGENCE · Every thermal anomaly leaves a trail.
      </div>
    </footer>
  );
}
