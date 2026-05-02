import { Incident, getFacilityById } from "@/data/mockData";
import { Link } from "wouter";
import { SeverityBadge } from "@/components/ui/SeverityBadge";

export function CaseFeed({ incidents }: { incidents: Incident[] }) {
  return (
    <div className="space-y-3">
      {incidents.map((incident) => {
        const facility = getFacilityById(incident.facilityId);
        return (
          <Link key={incident.id} href={`/case/${incident.facilityId}`}>
            <div className="group cursor-pointer p-4 border border-border/60 bg-card/40 backdrop-blur hover:border-primary/60 hover:shadow-[0_0_18px_rgba(255,122,0,0.15)] transition-all">
              <div className="flex items-center justify-between mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <span className="text-primary">{incident.caseNumber}</span>
                <SeverityBadge severity={incident.severity} />
              </div>
              <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                {incident.title}
              </h3>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                {facility?.name} · {facility?.country}
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                {incident.summary}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-border/40 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>
                  {incident.date} · {incident.time}
                </span>
                <span className="text-primary font-bold">
                  ANOMALY {incident.anomalyScore}
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
