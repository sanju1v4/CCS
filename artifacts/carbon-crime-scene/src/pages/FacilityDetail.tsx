import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  DISCLAIMER,
  getFacilityById,
  getIncidentsByFacilityId,
  getPrimaryIncidentForFacility,
} from "@/data/mockData";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import { SeverityBadge, StatusBadge } from "@/components/ui/SeverityBadge";
import { EvidenceBoard } from "@/components/case/EvidenceBoard";
import { ThermalChart } from "@/components/case/ThermalChart";
import { IncidentTimeline } from "@/components/case/IncidentTimeline";
import { VerdictPanel } from "@/components/case/VerdictPanel";
import { PossibleExplanations } from "@/components/case/PossibleExplanations";
import { CarbonReceiptModal } from "@/components/case/CarbonReceiptModal";
import { ArrowLeft, Brain, FileSignature } from "lucide-react";

export default function FacilityDetail() {
  const params = useParams();
  const facilityId = (params as { facilityId?: string }).facilityId ?? "";
  const facility = getFacilityById(facilityId);
  const incident = getPrimaryIncidentForFacility(facilityId);
  const allIncidents = getIncidentsByFacilityId(facilityId);
  const [open, setOpen] = useState(false);
  const [generating, setGenerating] = useState(false);

  if (!facility || !incident) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-semibold mb-2">Case file not found</h1>
          <Link href="/radar" className="text-primary font-mono text-sm">
            ← BACK TO RADAR
          </Link>
        </div>
      </div>
    );
  }

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setOpen(true);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative">
      <div className="noise-overlay" />
      <Navbar />

      <main className="flex-1 container max-w-screen-xl mx-auto px-4 py-8 relative z-10">
        <Link
          href="/radar"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground hover:text-primary mb-6"
        >
          <ArrowLeft className="w-3 h-3" /> Back to Radar
        </Link>

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-border/60 bg-gradient-to-br from-card/80 via-card/40 to-background backdrop-blur p-6 md:p-8 mb-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
          <div className="grid-overlay opacity-20" />

          <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                  CASE FILE · {incident.caseNumber}
                </div>
                <StatusBadge status={facility.status} />
              </div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">
                {facility.name}
              </h1>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground flex-wrap">
                <span>{facility.type}</span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground/60" />
                <span>{facility.city}, {facility.country}</span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground/60" />
                <span>
                  {facility.lat.toFixed(4)}°, {facility.lng.toFixed(4)}°
                </span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground/60" />
                <span>Last incident · {facility.lastIncidentDate}</span>
              </div>
              <p className="text-foreground/80 mt-4 max-w-2xl">{facility.description}</p>
              <p className="text-sm text-muted-foreground mt-3 max-w-2xl">
                Thermal activity at this facility has triggered an investigation case based on
                abnormal heat patterns and anomaly scoring.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3">
              <div className="text-right">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                  Anomaly Score
                </div>
                <div className="font-mono text-5xl font-bold text-primary leading-none">
                  {facility.anomalyScore}
                </div>
                <div className="font-mono text-[10px] text-muted-foreground mt-1">/ 100</div>
              </div>
              <SeverityBadge severity={facility.severity} />
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Confidence · {facility.confidence}
              </div>
            </div>
          </div>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 space-y-6">
            <EvidenceBoard incident={incident} facility={facility} />
            <ThermalChart trend={incident.trend} />
            <IncidentTimeline events={incident.timeline} />
          </div>

          <div className="space-y-6">
            {/* AI Investigation Summary */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg border border-primary/30 bg-gradient-to-br from-primary/10 via-card/40 to-card/40 backdrop-blur p-6 relative overflow-hidden"
            >
              <div className="absolute -left-10 -top-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-md border border-primary/40 bg-primary/10 flex items-center justify-center shrink-0">
                    <Brain className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                      AI INVESTIGATION SUMMARY
                    </div>
                    <h2 className="text-lg font-semibold leading-tight">{incident.title}</h2>
                  </div>
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed mb-3">
                  {incident.aiSummary}
                </p>
                <p className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/70">
                  Generated from simulated thermal trend, severity, and facility profile.
                </p>
              </div>
            </motion.div>

            <VerdictPanel incident={incident} />
            <PossibleExplanations incident={incident} />

            {/* Carbon Receipt CTA */}
            <div className="rounded-lg border border-destructive/40 bg-gradient-to-br from-destructive/10 via-card/50 to-primary/10 backdrop-blur p-6 text-center relative overflow-hidden">
              <div className="grid-overlay opacity-20" />
              <div className="relative">
                <FileSignature className="w-7 h-7 text-primary mx-auto mb-3" />
                <h3 className="text-xl font-bold mb-2">Carbon Receipt</h3>
                <p className="text-sm text-muted-foreground mb-5">
                  Generate a tamper-resistant evidence card for public sharing.
                </p>
                <button
                  onClick={handleGenerate}
                  disabled={generating}
                  className="w-full px-6 py-3 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-xs hover:bg-primary/90 transition-colors shadow-[0_0_22px_rgba(255,122,0,0.45)] disabled:opacity-70"
                >
                  {generating ? "Generating evidence receipt…" : "Generate Carbon Receipt"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* OTHER INCIDENTS AT THIS FACILITY */}
        {allIncidents.length > 1 && (
          <div className="rounded-lg border border-border/60 bg-card/40 backdrop-blur p-6 mb-6">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-4">
              OTHER INCIDENTS AT THIS FACILITY
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {allIncidents
                .filter((i) => i.id !== incident.id)
                .map((i) => (
                  <div
                    key={i.id}
                    className="p-4 border border-border/40 bg-card/30 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      <span className="text-primary">{i.caseNumber}</span>
                      <SeverityBadge severity={i.severity} />
                    </div>
                    <div className="font-semibold mb-1">{i.title}</div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{i.summary}</p>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* In-page disclaimer */}
        <div className="rounded-md border border-border/40 bg-card/30 p-4 mb-2">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
            About this case
          </div>
          <p className="text-xs text-muted-foreground/80 leading-relaxed">{DISCLAIMER}</p>
        </div>
      </main>

      <Footer />

      <CarbonReceiptModal
        open={open}
        onOpenChange={setOpen}
        facility={facility}
        incident={incident}
      />
    </div>
  );
}
