import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { facilities, incidents, getFacilityById } from "@/data/mockData";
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
  Search,
  FileText,
  FileSignature,
} from "lucide-react";

const investigations = [
  { icon: Flame, label: "Refineries", body: "Spot suspicious heat spikes, shutdowns, restarts, and possible flare-related activity." },
  { icon: Zap, label: "Power Plants", body: "Track operational changes, abnormal output, and unexpected thermal intensity." },
  { icon: Construction, label: "Cement Plants", body: "Monitor heat-heavy production sites where emissions are difficult to verify publicly." },
  { icon: Factory, label: "Steel Plants", body: "Identify sudden thermal ramp-ups and high-intensity production patterns." },
  { icon: Anchor, label: "Ports", body: "Reveal after-hours activity, idling heat signatures, and logistics-related anomalies." },
  { icon: Server, label: "Data Centers", body: "Track the heat behind cloud infrastructure, AI workloads, and cooling demand." },
  { icon: Building2, label: "Industrial Zones", body: "Investigate concentrated heat patterns across mixed-industry sites." },
];

const sampleCases: { facilityId: string; title: string; blurb: string }[] = [
  {
    facilityId: "delta-refinery",
    title: "Delta Refinery — Suspicious Night Heat Spike",
    blurb: "Thermal activity increased sharply after midnight across multiple observation windows.",
  },
  {
    facilityId: "east-steel-works",
    title: "East Steel Works — Sudden Thermal Ramp-Up",
    blurb: "A facility-level heat pattern suggests a significant operational increase compared with baseline activity.",
  },
  {
    facilityId: "north-basin-gas",
    title: "North Basin Gas Field — Possible Repeated Flaring",
    blurb: "Recurring high-intensity heat points were detected near flare infrastructure.",
  },
];

export default function LandingPage() {
  const heroPulses = facilities.map((f, i) => ({
    id: f.id,
    severity: f.severity,
    top: `${15 + ((i * 11) % 70)}%`,
    left: `${10 + ((i * 17) % 80)}%`,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-hidden">
      
      <Navbar />

      <main className="flex-1 relative z-10">
        {/* HERO */}
        <section className="relative pt-24 pb-24 md:pt-36 md:pb-40 px-4 overflow-hidden">
          {/* NASA Black Marble (Earth at Night) base layer */}
          <div
            className="absolute inset-0 -z-20 bg-center bg-cover"
            style={{
              backgroundImage: "url('/earth-night.jpg')",
              filter: "brightness(0.85) contrast(1.1) saturate(1.05)",
            }}
            aria-hidden
          />
          {/* Readability gradient: darken the top-left where the text sits, fade to reveal earth on the right */}
          <div
            className="absolute inset-0 -z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(105deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.82) 35%, rgba(0,0,0,0.55) 65%, rgba(0,0,0,0.35) 100%)",
            }}
            aria-hidden
          />
          {/* Subtle dot grid + thermal glows kept on top of the imagery */}
          <div className="absolute inset-0 -z-10 dot-grid opacity-20 pointer-events-none" />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 -z-10 pointer-events-none mix-blend-screen"
          >
            <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] animate-thermal-drift" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-destructive/10 blur-[100px] animate-thermal-drift-slow" />
          </motion.div>

          <div className="absolute inset-0 -z-10 pointer-events-none">
            {heroPulses.map((p) => (
              <div key={p.id} className="absolute" style={{ top: p.top, left: p.left }}>
                <span
                  className={`block w-2 h-2 rounded-full ${
                    p.severity === "Critical"
                      ? "bg-destructive shadow-[0_0_18px_4px_rgba(215,38,56,0.7)]"
                      : p.severity === "High"
                      ? "bg-destructive shadow-[0_0_14px_3px_rgba(215,38,56,0.55)]"
                      : p.severity === "Medium"
                      ? "bg-chart-2 shadow-[0_0_12px_2px_rgba(255,122,0,0.55)]"
                      : "bg-chart-3 shadow-[0_0_10px_2px_rgba(255,209,102,0.5)]"
                  }`}
                />
                <span
                  className={`absolute inset-0 w-2 h-2 rounded-full animate-ping ${
                    p.severity === "Critical" || p.severity === "High"
                      ? "bg-destructive"
                      : p.severity === "Medium"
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

              <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-bold tracking-[-0.04em] leading-[0.88] mb-6">
                Carbon
                <br />
                <span className="display italic text-primary" style={{ textShadow: "0 0 60px rgba(255,122,0,0.35)" }}>
                  Crime Scene
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-medium text-foreground/95 mb-5 tracking-tight">
                Expose <span className="text-primary">invisible</span> emissions.
              </p>
              <p className="text-lg text-muted-foreground max-w-2xl mb-4 leading-relaxed">
                Most carbon activity is hidden from public view. Carbon Crime Scene turns
                suspicious thermal signals into investigation-ready evidence, helping journalists,
                NGOs, researchers, and regulators inspect industrial hotspots before the story
                disappears.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-8">
                <Link
                  href="/radar"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-xs hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(255,122,0,0.45)] hover:shadow-[0_0_40px_rgba(255,122,0,0.7)]"
                >
                  Open Hotspot Radar
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/case/delta-refinery"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-border/80 text-foreground font-mono uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-colors"
                >
                  View Sample Case
                </Link>
              </div>
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mt-4">
                Satellite-style thermal intelligence · AI-generated case files · Public climate accountability
              </p>

              {/* Stats ticker */}
              <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-border/50 border border-border/60">
                {[
                  { k: "Facilities monitored", v: facilities.length },
                  { k: "Active cases", v: incidents.length },
                  { k: "Critical sites", v: facilities.filter((f) => f.severity === "Critical").length },
                  {
                    k: "Avg anomaly score",
                    v: Math.round(
                      facilities.reduce((s, f) => s + f.anomalyScore, 0) / facilities.length,
                    ),
                  },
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

        {/* PROBLEM */}
        <section className="py-24 border-t border-border/50">
          <div className="container max-w-screen-xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10">
            <SectionLabel index="01" label="The problem" />
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
                Emissions are invisible. <span className="text-primary">Evidence should not be.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Factories, refineries, ports, gas fields, and data centers can release or waste
                huge amounts of energy without the public ever seeing it. Traditional reports
                arrive late, are self-reported, and often hide the operational details that matter
                most.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Carbon Crime Scene changes that by turning abnormal heat activity into visible,
                inspectable case files.
              </p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-24 border-t border-border/50">
          <div className="container max-w-screen-xl mx-auto px-4">
            <SectionLabel index="02" label="How it works" />
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12 max-w-3xl">
              From thermal anomaly to public evidence in three steps.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/50 border border-border/60">
              {[
                {
                  step: "01",
                  icon: Search,
                  title: "Detect suspicious heat",
                  body: "Scan industrial hotspots for unusual thermal patterns such as night-time spikes, sudden ramp-ups, repeated flaring signals, or unexpected operational activity.",
                },
                {
                  step: "02",
                  icon: FileText,
                  title: "Build the case file",
                  body: "Each anomaly becomes an investigation page with before/after evidence, timeline, thermal trend, anomaly score, possible explanations, and AI-generated summary.",
                },
                {
                  step: "03",
                  icon: FileSignature,
                  title: "Generate a Carbon Receipt",
                  body: "Export a shareable evidence card that summarizes what happened, where it happened, how severe it was, and why it deserves attention.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="bg-background p-8 hover:bg-card/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="font-mono text-primary text-sm tracking-widest">{s.step}</div>
                    <s.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT YOU CAN INVESTIGATE */}
        <section className="py-24 border-t border-border/50">
          <div className="container max-w-screen-xl mx-auto px-4">
            <SectionLabel index="03" label="What can be investigated" />
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12 max-w-2xl">
              Every industrial hotspot tells a story.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {investigations.map((it, i) => (
                <motion.div
                  key={it.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="p-6 border border-border/60 bg-card/30 backdrop-blur hover:border-primary/60 hover:shadow-[0_0_25px_rgba(255,122,0,0.15)] transition-all group"
                >
                  <it.icon className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{it.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{it.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 -z-10 dot-grid opacity-20" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-destructive/10 blur-[120px] -z-10" />
          <div className="container max-w-4xl mx-auto px-4 text-center">
            <SectionLabel index="04" label="Product philosophy" centered />
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
              Suspicion is not a verdict.{" "}
              <span className="text-primary">It is where investigation begins.</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Carbon Crime Scene does not claim guilt from a single image. It organizes signals,
              patterns, and evidence so humans can investigate faster. The goal is not accusation.
              The goal is accountability.
            </p>
            <div className="mt-10 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              — Every thermal anomaly leaves a trail —
            </div>
          </div>
        </section>

        {/* SAMPLE CASES */}
        <section className="py-24 border-t border-border/50">
          <div className="container max-w-screen-xl mx-auto px-4">
            <SectionLabel index="05" label="Recent case files" />
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">
                Public evidence,
                <br />
                ready for inspection.
              </h2>
              <Link
                href="/cases"
                className="font-mono text-xs uppercase tracking-widest text-primary hover:underline"
              >
                View all cases →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sampleCases.map((c, idx) => {
                const facility = getFacilityById(c.facilityId)!;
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
                            {facility.id}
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
                            Investigate <ArrowRight className="w-3 h-3" />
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

        {/* PITCH MODE CARD */}
        <section className="py-16 border-t border-border/50">
          <div className="container max-w-4xl mx-auto px-4">
            <div className="rounded-lg border border-primary/30 bg-gradient-to-br from-primary/10 via-card/40 to-destructive/10 p-8 md:p-10 backdrop-blur relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-3 relative">
                PITCH MODE
              </div>
              <p className="text-xl md:text-2xl text-foreground/95 leading-relaxed relative">
                Carbon emissions are invisible, but industrial heat leaves evidence. Carbon Crime
                Scene turns suspicious thermal activity into public climate case files. It is not a
                generic climate dashboard. It is a{" "}
                <span className="text-primary font-semibold">
                  forensic evidence platform for carbon accountability
                </span>
                .
              </p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-24 border-t border-border/50 relative overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          <div className="container max-w-3xl mx-auto px-4 text-center relative">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Put carbon waste
              <br />
              <span className="text-primary">under investigation.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Open the Hotspot Radar and inspect the first case file.
            </p>
            <Link
              href="/radar"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors shadow-[0_0_30px_rgba(255,122,0,0.5)]"
            >
              Launch Investigation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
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
      className={`flex items-center gap-3 mb-6 ${
        centered ? "justify-center" : ""
      } font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground`}
    >
      <span className="text-primary">/{index}</span>
      <span className="w-8 h-px bg-border" />
      <span>{label}</span>
    </div>
  );
}
