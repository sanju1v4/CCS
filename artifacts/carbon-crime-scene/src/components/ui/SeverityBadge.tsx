import { Badge } from "@/components/ui/badge";
import { Severity, Status } from "@/data/mockData";

const sevStyles: Record<Severity, string> = {
  Low: "bg-chart-3/20 text-chart-3 border-chart-3/50",
  Medium: "bg-chart-2/20 text-chart-2 border-chart-2/50",
  High: "bg-destructive/20 text-destructive border-destructive/50",
  Critical:
    "bg-destructive/30 text-destructive border-destructive shadow-[0_0_12px_rgba(215,38,56,0.5)]",
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <Badge
      variant="outline"
      className={`${sevStyles[severity]} font-mono uppercase tracking-wider`}
    >
      {severity}
    </Badge>
  );
}

const statusStyles: Record<Status, string> = {
  "Suspicious":
    "bg-destructive/15 text-destructive border-destructive/60",
  "Under Watch": "bg-chart-2/15 text-chart-2 border-chart-2/60",
  "Critical":
    "bg-destructive/25 text-destructive border-destructive shadow-[0_0_10px_rgba(215,38,56,0.4)]",
  "Improving": "bg-emerald-500/15 text-emerald-400 border-emerald-500/50",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <Badge
      variant="outline"
      className={`${statusStyles[status]} font-mono uppercase tracking-wider`}
    >
      {status}
    </Badge>
  );
}
