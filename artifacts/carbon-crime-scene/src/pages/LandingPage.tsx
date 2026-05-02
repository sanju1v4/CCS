import { Navbar } from "@/components/layout/Navbar";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { mockFacilities, mockIncidents } from "@/data/mockData";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import {
  Factory,
  Zap,
  Construction,
  Anchor,
  Server,
  Flame,
  Building2,
  ArrowRight,
} from "lucide-react";

const investigations = [
  { icon: Flame, label: "Refineries" },
  { icon: Zap, label: "Power Plants" },
  { icon: Construction, label: "Cement Plants" },
  { icon: Factory, label: "Steel Plants" },
  { icon: Anchor, label: "Ports" },
  { icon: Server, label: "Data Centers" },
  { icon: Building2, label: "Industrial Zones" },
];

const sampleCaseTitles = [
  {
    title: "Night-time spike at Delta Refinery",
    facilityId: "fac-1",
    blurb: "Significant thermal bloom detected outside reported operational hours.",
  },
  {
    title: "Abnormal output at East Steel Works",
    facilityId: "fac-2",
    blurb: "Rapid increase in heat output observed beyond historical baseline.",
  },
  {
    title: "Repeated flare pattern at North Basin",
    facilityId: "fac-3",
    blurb: "Sustained high-intensity heat source consistent with continuous flaring.",
  },
];

export default function LandingPage() {
  // Build absolutely positioned pulses on the dot grid for the hero
  const heroPulses = mockFacilities.slice(0, 7).map((f, i) => ({
    id: f.id,
    severity: f.severity,
    top: `${15 + ((i * 11) % 70)}%`,
    left: `${10 + ((i * 17) % 80)}%`,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-hidden">
      <div className="noise-overlay" />
      <Navbar />

      <main className="flex-1 relative z-10">
        {/* HERO */}
        <section className="relative pt-24 pb-24 md:pt-36 md:pb-40 px-4 overflow-hidden">
          {/* Animated thermal background layers */}
          <div className="absolute inset-0 -z-10 dot-grid opacity-40" />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 -z-10"
          >
            <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-primary/15 blur-[120px] animate-thermal-drift" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-destructive/15 blur-[100px] animate-thermal-drift-slow" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-chart-3/10 blur-[80px]" />
          </motion.div>

          {/* Pulsing hotspots scattered in hero background */}
          <div className="absolute inset-0 -z-10 pointer-events-none">
            {heroPulses.map((p) => (
              <div
                key={p.id}
                className="absolute"
                style={{ top: p.top, left: p.left }}
              >
                <span
                  className={`block w-2 h-2 rounded-full ${
                    p.severity === "critical"
                      ? "bg-destructive shadow-[0_0_18px_4px_rgba(215,38,56,0.7)]"
                      : p.severity === "high"
                      ? "bg-destructive shadow-[0_0_14px_3px_rgba(215,38,56,0.55)]"
                      : p.severity === "medium"
                      ? "bg-chart-2 shadow-[0_0_12px_2px_rgba(255,122,0,0.55)]"
                      : "bg-chart-3 shadow-[0_0_10px_2px_rgba(255,209,102,0.5)]"
                  }`}
                />
                <span
                  className={`absolute inset-0 w-2 h-2 rounded-full animate-ping ${
                    p.severity === "critical" || p.severity === "high"
                      ? "bg-destructive"
                      : p.severity === "medium"
                      ? "bg-chart-2"
                      : "bg-chart-3"
                  } opacity-60`}
                />
              </div>
            ))}
          </div>

          <div className="container max-w-screen-xl mx-auto relative">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <div className="inline-flex items-center gap-2 border border-border/60 bg-card/50 backdrop-blur px-3 py-1.5 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse shadow-[0_0_8px_rgba(215,38,56,0.8)]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  LIVE FORENSIC INTELLIGENCE
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95] mb-6">
                Carbon
                <br />
                <span className="text-primary">Crime Scene</span>
              </h1>
              <p className="text-2xl md:text-3xl font-semibold text-foreground/90 mb-5 tracking-tight">
                Expose invisible emissions.
              </p>
              <p className="text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed">
                Carbon Crime Scene turns suspicious thermal activity into public evidence.
                Investigate industrial hotspots, analyze anomalies, and generate climate
                accountability case files.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <Link
                  href="/radar"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-xs hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(255,122,0,0.45)] hover:shadow-[0_0_40px_rgba(255,122,0,0.7)]"
                >
                  Open Hotspot Radar
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/case/fac-3"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-border/80 text-foreground font-mono uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-colors"
                >
                  View Sample Case
                </Link>
              </div>

              {/* Tickertape stats */}
              <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-border/50 border border-border/60">
                {[
                  { k: "Facilities tracked", v: mockFacilities.length },
                  { k: "Open cases", v: mockIncidents.length },
                  { k: "Critical alerts", v: mockFacilities.filter((f) => f.severity === "critical").length },
                  { k: "Countries observed", v: new Set(mockFacilities.map((f) => f.country)).size },
                ].map((s) => (
                  <div key={s.k} className="bg-background/80 backdrop-blur p-4">
                    <div className="font-mono text-3xl font-bold text-primary">{s.v}</div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                      {s.k}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-24 border-t border-border/50 relative">
          <div className="container max-w-screen-xl mx-auto px-4">
            <SectionLabel index="01" label="How it works" />
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12 max-w-2xl">
              Three steps from heat signal to public evidence.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/50 border border-border/60">
              {[
                {
                  step: "01",
                  title: "Detect anomalies",
                  body: "Continuous SWIR satellite telemetry surfaces heat patterns that diverge from baseline operations.",
                },
                {
                  step: "02",
                  title: "Investigate the evidence",
                  body: "Cross-reference thermal events with operator schedules, prior incidents, and known cause profiles.",
                },
                {
                  step: "03",
                  title: "Share the carbon receipt",
                  body: "Publish a tamper-resistant evidence card others can inspect, question, and amplify.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="bg-background p-8 hover:bg-card/40 transition-colors group"
                >
                  <div className="font-mono text-primary text-sm tracking-widest mb-6">{s.step}</div>
                  <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY IT MATTERS */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 -z-10 dot-grid opacity-20" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-destructive/10 blur-[120px] -z-10" />
          <div className="container max-w-4xl mx-auto px-4 text-center">
            <SectionLabel index="02" label="Why it matters" centered />
            <p className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              Most emissions are invisible to the public.{" "}
              <span className="text-primary">
                Carbon Crime Scene transforms heat anomalies into evidence
              </span>{" "}
              people can inspect, question, and share.
            </p>
            <div className="mt-10 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              — Every thermal anomaly leaves a trail —
            </div>
          </div>
        </section>

        {/* WHAT YOU CAN INVESTIGATE */}
        <section className="py-24 border-t border-border/50">
          <div className="container max-w-screen-xl mx-auto px-4">
            <SectionLabel index="03" label="What you can investigate" />
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12 max-w-2xl">
              Industrial heat is now investigable.
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {investigations.map((it, i) => (
                <motion.div
                  key={it.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="aspect-square border border-border/60 bg-card/30 backdrop-blur flex flex-col items-center justify-center gap-3 hover:border-primary/60 hover:shadow-[0_0_25px_rgba(255,122,0,0.2)] transition-all group"
                >
                  <it.icon className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
                  <div className="font-mono text-[10px] uppercase tracking-widest text-foreground text-center px-2">
                    {it.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SAMPLE CASES */}
        <section className="py-24 border-t border-border/50 relative">
          <div className="container max-w-screen-xl mx-auto px-4">
            <SectionLabel index="04" label="Sample cases" />
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">
                Suspicion is not a verdict.
                <br />
                Evidence is where it begins.
              </h2>
              <Link
                href="/cases"
                className="font-mono text-xs uppercase tracking-widest text-primary hover:underline"
              >
                View all cases →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sampleCaseTitles.map((c, idx) => {
                const facility = mockFacilities.find((f) => f.id === c.facilityId)!;
                return (
                  <motion.div
                    key={c.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Link href={`/case/${c.facilityId}`}>
                      <div className="group p-6 border border-border/60 bg-card/40 backdrop-blur hover:border-primary/60 hover:shadow-[0_0_25px_rgba(255,122,0,0.2)] transition-all h-full cursor-pointer">
                        <div className="flex items-center justify-between mb-4">
                          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                            CASE {facility.id.toUpperCase()}
                          </div>
                          <SeverityBadge severity={facility.severity} />
                        </div>
                        <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors leading-snug">
                          {c.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                          {c.blurb}
                        </p>
                        <div className="flex items-center justify-between border-t border-border/40 pt-4">
                          <div className="font-mono text-xs">
                            <span className="text-muted-foreground">Anomaly · </span>
                            <span className="text-primary font-bold">{facility.anomalyScore}</span>
                          </div>
                          <div className="font-mono text-[11px] uppercase tracking-widest text-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                            Open file <ArrowRight className="w-3 h-3" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FOOTER CTA */}
        <section className="py-24 border-t border-border/50 relative overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          <div className="container max-w-3xl mx-auto px-4 text-center relative">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Public climate accountability
              <br />
              <span className="text-primary">starts with visible proof.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Open the radar. Pick a hotspot. Build a case.
            </p>
            <Link
              href="/radar"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors shadow-[0_0_30px_rgba(255,122,0,0.5)]"
            >
              Enter the Radar <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <footer className="border-t border-border/50 py-8">
          <div className="container max-w-screen-xl mx-auto px-4 flex items-center justify-between flex-wrap gap-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>CARBON CRIME SCENE · v0.1 · FORENSIC INTELLIGENCE</span>
            <span>Every thermal anomaly leaves a trail.</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

function SectionLabel({
  index,
  label,
  centered,
}: {
  index: string;
  label: string;
  centered?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 mb-6 ${centered ? "justify-center" : ""} font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground`}
    >
      <span className="text-primary">/{index}</span>
      <span className="w-8 h-px bg-border" />
      <span>{label}</span>
    </div>
  );
}
