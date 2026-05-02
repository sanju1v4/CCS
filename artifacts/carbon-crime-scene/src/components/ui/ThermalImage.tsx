export function ThermalImage({ className, intensity = "medium" }: { className?: string, intensity?: "low" | "medium" | "high" }) {
  const gradientMap = {
    low: "radial-gradient(circle at 50% 50%, rgba(255,209,102,0.4) 0%, rgba(215,38,56,0.1) 40%, transparent 70%)",
    medium: "radial-gradient(circle at 60% 40%, rgba(255,122,0,0.6) 0%, rgba(215,38,56,0.3) 50%, transparent 80%)",
    high: "radial-gradient(circle at 45% 55%, rgba(215,38,56,0.8) 0%, rgba(255,122,0,0.5) 40%, rgba(255,209,102,0.2) 70%, transparent 100%)",
  };

  return (
    <div className={`relative overflow-hidden bg-[#0a0a0c] border border-border/50 rounded-md ${className}`}>
      <div className="grid-overlay opacity-30"></div>
      <div className="absolute inset-0" style={{ background: gradientMap[intensity] }}></div>
      <div className="noise-overlay opacity-10"></div>
      <div className="scanline"></div>
    </div>
  );
}