import { Dialog, DialogContent } from "@/components/ui/dialog";
import { DISCLAIMER, Facility, Incident } from "@/data/mockData";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Crosshair, Copy, Download, Share2, X } from "lucide-react";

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

// Deterministic-ish barcode bars
function barcodeBars(seed: string) {
  const bars: { w: number }[] = [];
  let acc = 0;
  for (let i = 0; i < seed.length * 4; i++) {
    acc = (acc * 33 + seed.charCodeAt(i % seed.length) + i) % 7;
    bars.push({ w: acc < 2 ? 1 : acc < 5 ? 2 : 3 });
  }
  return bars;
}

export function CarbonReceiptModal({ open, onOpenChange, facility, incident }: Props) {
  const [stage, setStage] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) {
      setStage(0);
      setDone(false);
      return;
    }
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    stages.forEach((_, i) => {
      timeouts.push(setTimeout(() => setStage(i + 1), (i + 1) * 220));
    });
    timeouts.push(setTimeout(() => setDone(true), stages.length * 220 + 350));
    return () => timeouts.forEach(clearTimeout);
  }, [open]);

  const receiptId = `CCS-${incident.caseNumber.replace(/\D/g, "")}-${facility.id
    .slice(0, 4)
    .toUpperCase()}`;
  const issued = new Date().toISOString().replace("T", " ").split(".")[0] + " UTC";
  const bars = barcodeBars(receiptId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[640px] bg-transparent border-0 p-0 shadow-none">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-sm border border-primary/30 bg-background/95 backdrop-blur p-12 min-h-[420px] flex flex-col items-center justify-center relative overflow-hidden"
            >
              <div className="grid-overlay opacity-30" />
              <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />

              <div className="relative w-28 h-28 mb-8">
                <div className="absolute inset-0 rounded-full border-2 border-primary/15" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-primary"
                />
                <div className="absolute inset-3 rounded-full border border-destructive/30" />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-3 rounded-full border border-transparent border-b-destructive"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Crosshair className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-primary mb-1">
                Generating Evidence Receipt
              </div>
              <div className="font-mono text-[10px] tracking-widest text-muted-foreground/70 mb-6">
                {Math.min(stage * 20, 100).toString().padStart(3, "0")}%
              </div>

              <div className="space-y-1.5 w-full max-w-xs">
                {stages.map((s, i) => (
                  <div
                    key={s}
                    className={`font-mono text-[10px] tracking-wider flex items-center gap-3 transition-colors ${
                      i < stage
                        ? "text-foreground"
                        : "text-muted-foreground/30"
                    }`}
                  >
                    <span
                      className={`inline-block w-3 text-center ${
                        i < stage ? "text-primary" : ""
                      }`}
                    >
                      {i < stage ? "▸" : "·"}
                    </span>
                    <span className="flex-1">{s}</span>
                    <span className="text-[9px]">
                      {i < stage ? "OK" : i === stage ? "··" : ""}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="receipt"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Perforated top edge */}
              <div className="perf-edge-top mx-2" />

              <div
                className="relative bg-[#0a0a0c] border border-primary/30"
                style={{
                  boxShadow:
                    "0 0 0 1px rgba(255,122,0,0.15), 0 30px 80px -20px rgba(255,122,0,0.35), 0 0 60px rgba(215,38,56,0.18)",
                }}
              >
                {/* Watermark */}
                <div className="watermark-classified">EVIDENCE</div>

                {/* Top thermal gradient bar */}
                <div
                  className="h-1.5"
                  style={{
                    background:
                      "linear-gradient(90deg, #FFD166 0%, #FF7A00 35%, #D72638 70%, #8F1D2C 100%)",
                  }}
                />

                {/* Header */}
                <div className="relative px-7 sm:px-9 pt-7 pb-5 border-b border-border/60">
                  <div className="grid-overlay opacity-30" />
                  <div className="relative flex items-start justify-between gap-6">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Crosshair className="w-3.5 h-3.5 text-primary" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-primary">
                          CARBON · CRIME · SCENE
                        </span>
                      </div>
                      <h2
                        className="display text-3xl sm:text-4xl text-foreground leading-none mb-1.5"
                        style={{ letterSpacing: "-0.025em" }}
                      >
                        Carbon Receipt
                      </h2>
                      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                        Public evidence summary · climate accountability
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="stamp">CLASSIFIED · OPEN</div>
                      <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Receipt
                      </div>
                      <div className="font-mono text-xs text-foreground">{receiptId}</div>
                    </div>
                  </div>
                </div>

                {/* Meta strip */}
                <div className="grid grid-cols-4 border-b border-border/60 font-mono text-[10px] uppercase tracking-widest">
                  <Meta label="Case" value={incident.caseNumber} />
                  <Meta label="Severity" value={incident.severity} accent />
                  <Meta label="Anomaly" value={`${incident.anomalyScore}/100`} accent />
                  <Meta label="Confidence" value={incident.confidence} />
                </div>

                {/* Body */}
                <div className="relative p-7 sm:p-9 space-y-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                    <Field label="Facility" value={facility.name} />
                    <Field
                      label="Location"
                      value={`${facility.city}, ${facility.country}`}
                    />
                    <Field label="Industry Type" value={facility.type} />
                    <Field label="Incident Type" value={incident.title} />
                    <Field
                      label="Date / Time (UTC)"
                      value={`${incident.date} · ${incident.time}`}
                      mono
                    />
                    <Field label="Possible Cause" value={incident.possibleCause} />
                    <Field
                      label="Preliminary Verdict"
                      value={incident.verdict}
                      mono
                      accent
                    />
                    <Field
                      label="Coordinates"
                      value={`${facility.lat.toFixed(4)}°, ${facility.lng.toFixed(4)}°`}
                      mono
                    />
                  </div>

                  {/* AI Summary */}
                  <div className="relative">
                    <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-destructive to-transparent" />
                    <div className="pl-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mb-2">
                        AI Investigation Summary
                      </div>
                      <p className="text-[15px] text-foreground/95 leading-relaxed">
                        {incident.aiSummary}
                      </p>
                    </div>
                  </div>

                  {/* Barcode + sig */}
                  <div className="flex items-end justify-between gap-6 pt-5 border-t border-border/60">
                    <div className="flex-1 min-w-0">
                      <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
                        Forensic Signature
                      </div>
                      <div className="barcode text-foreground/90">
                        {bars.map((b, i) => (
                          <span key={i} style={{ width: b.w, opacity: 0.9 }} />
                        ))}
                      </div>
                      <div className="font-mono text-[9px] tracking-[0.2em] text-muted-foreground/80 mt-1.5">
                        SIG · 0x
                        {receiptId.toLowerCase().replace(/-/g, "")}
                        {Math.random().toString(16).slice(2, 6)}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
                        Issued
                      </div>
                      <div className="font-mono text-[11px] text-foreground">{issued}</div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mt-2">
                        Authority
                      </div>
                      <div className="font-mono text-[11px] text-foreground">
                        Carbon Crime Scene · v0.1
                      </div>
                    </div>
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="px-7 sm:px-9 pb-5 border-t border-border/60 pt-4">
                  <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-destructive/90 mb-1.5">
                    ⚠ Disclaimer
                  </div>
                  <p className="text-[11px] text-muted-foreground/80 leading-relaxed">
                    {DISCLAIMER}
                  </p>
                </div>

                {/* Footer thermal bar */}
                <div
                  className="h-1.5"
                  style={{
                    background:
                      "linear-gradient(90deg, #8F1D2C 0%, #D72638 30%, #FF7A00 65%, #FFD166 100%)",
                  }}
                />
              </div>

              {/* Perforated bottom edge */}
              <div className="perf-edge-bottom mx-2" />

              {/* Action bar (outside the receipt card) */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
                <ActionBtn
                  onClick={() => {
                    navigator.clipboard
                      ?.writeText(`${window.location.href}#${receiptId}`)
                      .catch(() => {});
                    toast.success("Case link copied");
                  }}
                  icon={<Copy className="w-3.5 h-3.5" />}
                  label="Copy Link"
                />
                <ActionBtn
                  onClick={() => toast("Report export coming soon")}
                  icon={<Download className="w-3.5 h-3.5" />}
                  label="Download"
                />
                <ActionBtn
                  onClick={() => toast.success("Carbon Receipt ready to share")}
                  icon={<Share2 className="w-3.5 h-3.5" />}
                  label="Share Case"
                  primary
                />
                <ActionBtn
                  onClick={() => onOpenChange(false)}
                  icon={<X className="w-3.5 h-3.5" />}
                  label="Close"
                  danger
                />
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
      <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-1.5">
        {label}
      </div>
      <div
        className={`${mono ? "font-mono" : ""} ${
          accent ? "text-primary" : "text-foreground"
        } text-[14px] leading-tight`}
      >
        {value}
      </div>
    </div>
  );
}

function Meta({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="px-4 py-3 border-r border-border/60 last:border-r-0">
      <div className="text-muted-foreground mb-1">{label}</div>
      <div
        className={`text-sm font-bold ${
          accent ? "text-primary" : "text-foreground"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function ActionBtn({
  onClick,
  icon,
  label,
  primary,
  danger,
}: {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  primary?: boolean;
  danger?: boolean;
}) {
  const cls = primary
    ? "bg-primary text-primary-foreground hover:bg-primary/90 border-primary shadow-[0_0_20px_rgba(255,122,0,0.45)]"
    : danger
    ? "border-border hover:border-destructive hover:text-destructive"
    : "border-border hover:border-primary hover:text-primary";
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-3 py-2.5 text-[11px] font-mono uppercase tracking-[0.2em] border bg-background/60 backdrop-blur transition-all ${cls}`}
    >
      {icon}
      {label}
    </button>
  );
}
