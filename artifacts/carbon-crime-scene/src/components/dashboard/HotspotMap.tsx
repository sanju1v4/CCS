import { Facility, mapPositions } from "@/data/mockData";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

const glowFor = (severity: string) => {
  switch (severity) {
    case "Critical":
      return "bg-destructive shadow-[0_0_18px_4px_rgba(215,38,56,0.85)]";
    case "High":
      return "bg-destructive shadow-[0_0_14px_3px_rgba(215,38,56,0.65)]";
    case "Medium":
      return "bg-chart-2 shadow-[0_0_12px_3px_rgba(255,122,0,0.6)]";
    case "Low":
      return "bg-chart-3 shadow-[0_0_10px_2px_rgba(255,209,102,0.55)]";
    default:
      return "bg-muted";
  }
};

interface Props {
  facilities: Facility[];
  scanning?: boolean;
  highlightIds?: string[];
}

export function HotspotMap({ facilities, scanning = false, highlightIds = [] }: Props) {
  const [, setLocation] = useLocation();
  const highlightSet = new Set(highlightIds);

  return (
    <div className="relative w-full h-[600px] bg-[#050505] rounded-xl border border-border/60 overflow-hidden">
      {/* Map grid backdrop */}
      <div className="absolute inset-0 grid-overlay opacity-25" />
      {/* Subtle world-like horizontal latitude bands */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute left-0 right-0 border-t border-border/20"
            style={{ top: `${(i + 1) * 14}%` }}
          />
        ))}
      </div>
      {/* Radar rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {[180, 320, 460].map((s, i) => (
          <motion.div
            key={s}
            className="absolute rounded-full border border-primary/15"
            style={{
              width: s,
              height: s,
              left: -s / 2,
              top: -s / 2,
            }}
            animate={
              scanning
                ? { opacity: [0.2, 0.7, 0.2], scale: [1, 1.04, 1] }
                : { opacity: 0.3, scale: 1 }
            }
            transition={{
              duration: 1.6,
              repeat: scanning ? Infinity : 0,
              delay: i * 0.25,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Ambient passive scan bar */}
      {!scanning && <div className="scanner-bar" />}

      {/* DRAMATIC SATELLITE SCAN MODE OVERLAY */}
      <AnimatePresence>
        {scanning && (
          <>
            {/* Sweeping bright scan line */}
            <motion.div
              key="sweep"
              initial={{ top: "-15%" }}
              animate={{ top: "115%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 3, ease: "easeInOut" }}
              className="absolute left-0 right-0 pointer-events-none z-20"
              style={{ height: 220 }}
            >
              <div
                className="absolute inset-x-0 top-0 bottom-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 0%, rgba(255,122,0,0.05) 30%, rgba(255,122,0,0.45) 49%, rgba(255,255,255,0.95) 50%, rgba(255,122,0,0.45) 51%, rgba(255,122,0,0.05) 70%, transparent 100%)",
                  filter: "blur(1px)",
                  mixBlendMode: "screen",
                }}
              />
              <div
                className="absolute inset-x-0"
                style={{
                  top: "50%",
                  height: 2,
                  background: "rgba(255,255,255,0.95)",
                  boxShadow:
                    "0 0 18px rgba(255,122,0,0.95), 0 0 40px rgba(255,122,0,0.6), 0 0 80px rgba(215,38,56,0.45)",
                }}
              />
            </motion.div>

            {/* Crosshair targeting reticle (corners) */}
            {[
              "top-3 left-3 border-t-2 border-l-2",
              "top-3 right-3 border-t-2 border-r-2",
              "bottom-3 left-3 border-b-2 border-l-2",
              "bottom-3 right-3 border-b-2 border-r-2",
            ].map((cls) => (
              <motion.div
                key={cls}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`absolute w-8 h-8 border-primary ${cls} z-20 pointer-events-none`}
              />
            ))}

            {/* SCAN status HUD */}
            <motion.div
              key="hud"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute top-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex items-center gap-3 px-4 py-2 bg-black/70 border border-primary/40 backdrop-blur-md"
              style={{ boxShadow: "0 0 24px rgba(255,122,0,0.35)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse shadow-[0_0_8px_rgba(215,38,56,0.9)]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-primary">
                SATELLITE SCAN · ACTIVE
              </span>
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                SWIR · 1064nm
              </span>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {facilities.map((f) => {
        const pos = mapPositions[f.id] ?? { x: 50, y: 50 };
        const highlighted = highlightSet.has(f.id);
        return (
          <button
            key={f.id}
            onClick={() => setLocation(`/case/${f.id}`)}
            className="absolute group z-10"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            aria-label={`Open case file for ${f.name}`}
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              {/* highlight ring for top suspects */}
              {highlighted && (
                <>
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 14 }}
                    className="absolute -inset-4 rounded-full border-2 border-primary"
                    style={{
                      boxShadow:
                        "0 0 24px rgba(255,122,0,0.7), inset 0 0 12px rgba(255,122,0,0.4)",
                    }}
                  />
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0.8 }}
                    animate={{ scale: 1.6, opacity: 0 }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                    className="absolute -inset-4 rounded-full border border-primary"
                  />
                </>
              )}
              <motion.span
                className={`block w-3 h-3 rounded-full ${glowFor(f.severity)}`}
                animate={
                  scanning
                    ? { scale: [1, 1.7, 1], opacity: [0.85, 1, 0.85] }
                    : { scale: 1, opacity: 1 }
                }
                transition={{
                  duration: 0.8,
                  repeat: scanning ? Infinity : 0,
                  ease: "easeInOut",
                }}
              />
              {(f.severity === "Critical" || f.severity === "High") && (
                <span
                  className={`absolute inset-0 rounded-full animate-ping opacity-70 ${
                    f.severity === "Critical" ? "bg-destructive" : "bg-destructive/70"
                  }`}
                />
              )}

              {/* Anomaly score chip when revealed as top suspect */}
              {highlighted && (
                <motion.div
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 }}
                  className="absolute left-5 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-primary text-primary-foreground font-mono text-[10px] font-bold tracking-widest whitespace-nowrap pointer-events-none"
                  style={{ boxShadow: "0 0 14px rgba(255,122,0,0.6)" }}
                >
                  {f.anomalyScore} · {f.severity.toUpperCase()}
                </motion.div>
              )}

              <div className="absolute top-4 left-1/2 -translate-x-1/2 hidden group-hover:block w-56 bg-background/95 border border-border rounded-md p-3 shadow-xl z-20 pointer-events-none">
                <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-1">
                  {f.id}
                </div>
                <div className="font-semibold text-sm">{f.name}</div>
                <div className="text-xs text-muted-foreground mb-2">
                  {f.type} · {f.country}
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                  <span className="text-muted-foreground">Anomaly</span>
                  <span className="text-primary font-bold">{f.anomalyScore}</span>
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest mt-1">
                  <span className="text-muted-foreground">Severity</span>
                  <span className="text-foreground">{f.severity}</span>
                </div>
              </div>
              {!highlighted && (
                <div className="absolute top-3 left-3 font-mono text-[9px] uppercase tracking-widest text-muted-foreground/80 whitespace-nowrap pointer-events-none">
                  {f.name.split(" ")[0]}
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
