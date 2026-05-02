import { Navbar } from "@/components/layout/Navbar";
import { mockFacilities, mockIncidents } from "@/data/mockData";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import { EvidenceBoard } from "@/components/case/EvidenceBoard";
import { ThermalChart } from "@/components/case/ThermalChart";
import { IncidentTimeline } from "@/components/case/IncidentTimeline";
import { VerdictPanel } from "@/components/case/VerdictPanel";
import { CarbonReceiptModal } from "@/components/case/CarbonReceiptModal";
import { ArrowLeft, FileText } from "lucide-react";

const statusTone: Record<string, string> = {
  "Critical": "border-destructive/70 text-destructive bg-destructive/15 shadow-[0_0_12px_rgba(215,38,56,0.4)]",
  "Suspicious": "border-chart-2/60 text-chart-2 bg-chart-2/10",
  "Under Watch": "border-chart-3/60 text-chart-3 bg-chart-3/10",
  "Improving": "border-border text-muted-foreground bg-card/40",
};

export default function FacilityDetail() {
  const params = useParams();
  const facilityId = (params as { facilityId?: string }).facilityId;
  const facility = mockFacilities.find((f) => f.id === facilityId);
  const incident =
    mockIncidents
      .filter((i) => i.facilityId === facilityId)
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))[0] ?? mockIncidents[0];
  const [open, setOpen] = useState(false);

  if (!facility) {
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
              <div className="flex items-center gap-2 mb-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                  CASE FILE · {facility.id.toUpperCase()}
                </div>
                <span
                  className={`font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5 ${statusTone[facility.status]}`}
                >
                  {facility.status}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">
                {facility.name}
              </h1>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <span>{facility.type}</span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground/60" />
                <span>{facility.country}</span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground/60" />
                <span>
                  {facility.lat.toFixed(4)}°, {facility.lng.toFixed(4)}°
                </span>
              </div>
              <p className="text-foreground/80 mt-4 max-w-2xl">{facility.description}</p>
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
            </div>
          </div>
        </motion.div>

        {/* AI SUMMARY */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-primary/30 bg-gradient-to-r from-primary/10 via-card/40 to-card/40 backdrop-blur p-6 mb-6 relative overflow-hidden"
        >
          <div className="absolute -left-10 -top-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
          <div className="flex items-start gap-4 relative">
            <div className="w-10 h-10 rounded-md border border-primary/40 bg-primary/10 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mb-1">
                AI INVESTIGATION SUMMARY
              </div>
              <p className="text-foreground/90 leading-relaxed">
                Thermal activity at <span className="font-semibold">{facility.name}</span> has
                increased significantly during recent monitoring periods, especially during
                night-time hours. The detected pattern is consistent with{" "}
                <span className="text-primary">{incident.possibleCause.toLowerCase()}</span> and may
                indicate intensified production, flaring, or abnormal operational activity. Cross
                reference with operator-reported schedules shows a meaningful divergence from the
                historical baseline.
              </p>
            </div>
          </div>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 space-y-6">
            <EvidenceBoard incident={incident} />
            <ThermalChart seed={facility.anomalyScore} />
          </div>
          <div className="space-y-6">
            <VerdictPanel incident={incident} />
            <IncidentTimeline />
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="rounded-lg border border-border/60 bg-gradient-to-br from-destructive/10 via-card/40 to-primary/10 backdrop-blur p-8 text-center relative overflow-hidden"
        >
          <div className="grid-overlay opacity-20" />
          <div className="relative">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-2">
              PUBLIC ACCOUNTABILITY
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              Make this evidence undeniable.
            </h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Generate a tamper-resistant Carbon Receipt — a shareable evidence card with the full
              forensic snapshot of this case file.
            </p>
            <button
              onClick={() => setOpen(true)}
              className="px-8 py-3 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors shadow-[0_0_25px_rgba(255,122,0,0.5)]"
            >
              Generate Carbon Receipt
            </button>
          </div>
        </motion.div>
      </main>

      <CarbonReceiptModal
        open={open}
        onOpenChange={setOpen}
        facility={facility}
        incident={incident}
      />
    </div>
  );
}
