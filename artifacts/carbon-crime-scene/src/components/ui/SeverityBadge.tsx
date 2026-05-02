import { Badge } from "@/components/ui/badge";
import { Severity } from "@/data/mockData";

export function SeverityBadge({ severity }: { severity: Severity }) {
  const styles = {
    low: "bg-chart-3/20 text-chart-3 border-chart-3/50",
    medium: "bg-chart-2/20 text-chart-2 border-chart-2/50",
    high: "bg-destructive/20 text-destructive border-destructive/50",
    critical: "bg-destructive/30 text-destructive border-destructive animate-pulse glow-red",
  };

  return (
    <Badge variant="outline" className={`${styles[severity]} font-mono uppercase tracking-wider`}>
      {severity}
    </Badge>
  );
}