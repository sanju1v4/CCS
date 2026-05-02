import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Facility, Incident } from "@/data/mockData";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  facility: Facility;
  incident: Incident;
}

const stages = [
  "INITIALIZING FORENSIC PIPELINE",
  "CROSS-REFERENCING THERMAL BASELINE",
  "CALCULATING ANOMALY DELTA",
  "COMPILING EVIDENCE PACKAGE",
  "SIGNING CARBON RECEIPT",
];

export function CarbonReceiptModal({ open, onOpenChange, facility, incident }: Props) {
  const [stage, setStage] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) {
      setStage(0);
      setDone(false);
      return;
    }
    const intervals: ReturnType<typeof setTimeout>[] = [];
    stages.forEach((_, i) => {
      intervals.push(setTimeout(() => setStage(i + 1), (i + 1) * 350));
    });
    intervals.push(setTimeout(() => setDone(true), stages.length * 350 + 300));
    return () => intervals.forEach(clearTimeout);
  }, [open]);

  const receiptId = `CCS-${facility.id.replace("fac-", "").padStart(4, "0")}-${incident.id.replace("inc-", "").padStart(4, "0")}`;
  const issued = new Date().toISOString().replace("T", " ").split(".")[0] + " UTC";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl bg-background border-border/60 p-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-10 min-h-[400px] flex flex-col items-center justify-center"
            >
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-primary"
                />
                <div className="absolute inset-3 rounded-full border border-destructive/40" />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-3 rounded-full border border-transparent border-b-destructive"
                />
                <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-primary">
                  {Math.min(stage * 20, 100)}%
                </div>
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
                ANALYZING EVIDENCE
              </div>
              <div className="space-y-1 w-full max-w-xs">
                {stages.map((s, i) => (
                  <div
                    key={s}
                    className={`font-mono text-[10px] tracking-wider flex items-center gap-2 transition-colors ${
                      i < stage ? "text-foreground" : "text-muted-foreground/40"
                    }`}
                  >
                    <span>{i < stage ? "[OK]" : "[..]"}</span>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="receipt"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="relative"
            >
              {/* Thermal gradient border */}
              <div className="absolute inset-0 pointer-events-none rounded-md" style={{
                background: "linear-gradient(135deg, rgba(255,122,0,0.25), transparent 35%, transparent 65%, rgba(215,38,56,0.25))",
              }} />
              <div className="relative p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-border/60 pb-4 mb-5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                      CARBON RECEIPT
                    </div>
                    <div className="text-2xl font-semibold tracking-tight">
                      Evidence Certificate
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Receipt ID
                    </div>
                    <div className="font-mono text-xs text-foreground">{receiptId}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  <Field label="Facility" value={facility.name} />
                  <Field label="Location" value={`${facility.country}`} mono />
                  <Field label="Incident Type" value={incident.title} />
                  <Field label="Date" value={incident.date.split("T")[0]} mono />
                  <Field
                    label="Anomaly Score"
                    value={`${incident.anomalyScore} / 100`}
                    mono
                    accent
                  />
                  <Field label="Severity" value={incident.severity.toUpperCase()} mono accent />
                  <Field label="Confidence" value={incident.confidence} mono />
                  <Field label="AI Verdict" value={incident.verdict} />
                </div>

                <div className="mt-6 p-4 border-l-2 border-primary bg-card/40 rounded-r-md">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                    Investigator Summary
                  </div>
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    Thermal evidence suggests a {incident.severity}-severity event consistent with{" "}
                    {incident.possibleCause.toLowerCase()}. {incident.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground border-t border-border/60 pt-4">
                  <span>ISSUED · {issued}</span>
                  <span>SIG · 0x{receiptId.toLowerCase().replace(/-/g, "")}</span>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  <button
                    onClick={() => toast.success("Link copied to clipboard")}
                    className="px-3 py-2 text-xs font-mono uppercase tracking-widest border border-border hover:border-primary hover:text-primary transition-colors"
                  >
                    Copy Link
                  </button>
                  <button
                    onClick={() => toast("Export coming soon")}
                    className="px-3 py-2 text-xs font-mono uppercase tracking-widest border border-border hover:border-primary hover:text-primary transition-colors"
                  >
                    Download
                  </button>
                  <button
                    onClick={() => toast.success("Share dialog opened")}
                    className="px-3 py-2 text-xs font-mono uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    Share Case
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  value,
  mono,
  accent,
}: {
  label: string;
  value: string;
  mono?: boolean;
  accent?: boolean;
}) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
        {label}
      </div>
      <div
        className={`${mono ? "font-mono" : ""} ${
          accent ? "text-primary" : "text-foreground"
        } text-sm`}
      >
        {value}
      </div>
    </div>
  );
}
