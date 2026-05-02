import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Satellite, Search, FileSignature } from "lucide-react";

const steps = [
  {
    icon: Satellite,
    title: "Detect anomalies",
    body: "Continuous SWIR satellite telemetry surfaces heat signatures that diverge from each facility's historical baseline.",
  },
  {
    icon: Search,
    title: "Investigate the evidence",
    body: "Cross-reference thermal events with operator schedules, weather, and prior incident patterns to build a case file.",
  },
  {
    icon: FileSignature,
    title: "Share the carbon receipt",
    body: "Publish a tamper-resistant evidence card with anomaly score, AI verdict, and a shareable forensic snapshot.",
  },
];

const principles = [
  "Most emissions are invisible. Evidence should not be.",
  "Suspicion is not a verdict. It is where investigation begins.",
  "Public climate accountability starts with visible proof.",
  "Industrial heat can be investigated.",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative">
      <div className="noise-overlay" />
      <Navbar />

      <main className="flex-1 container max-w-screen-xl mx-auto px-4 py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-16"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary mb-3">
            MANIFEST · v0.1
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Carbon emissions are invisible.
            <br />
            <span className="text-primary">Evidence shouldn't be.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Carbon Crime Scene is a forensic intelligence platform built for climate journalists,
            ESG analysts, NGOs, and regulators. We turn suspicious thermal activity into public,
            shareable evidence — with the rigor of an investigation, not the noise of a dashboard.
          </p>
        </motion.div>

        <section className="mb-20">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
            How it works
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative p-6 border border-border/60 bg-card/40 backdrop-blur hover:border-primary/40 transition-colors"
              >
                <div className="absolute top-3 right-3 font-mono text-[10px] text-muted-foreground">
                  0{i + 1}
                </div>
                <div className="w-10 h-10 rounded-md border border-primary/40 bg-primary/10 flex items-center justify-center mb-4">
                  <s.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
            Operating principles
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {principles.map((p) => (
              <div
                key={p}
                className="p-6 border-l-2 border-primary bg-card/30 backdrop-blur text-lg font-medium text-foreground/90"
              >
                {p}
              </div>
            ))}
          </div>
        </section>

        <div className="rounded-lg border border-border/60 bg-gradient-to-r from-card/60 to-primary/10 p-8 text-center">
          <h3 className="text-2xl font-bold mb-2">Start an investigation.</h3>
          <p className="text-muted-foreground mb-5">
            Open the radar and pick a hotspot to inspect.
          </p>
          <Link
            href="/radar"
            className="inline-block px-6 py-3 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-xs hover:bg-primary/90 transition-colors"
          >
            Open Hotspot Radar
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
