import { Incident } from "@/data/mockData";
import { Link } from "wouter";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import { Card, CardContent } from "@/components/ui/card";

export function CaseFeed({ incidents }: { incidents: Incident[] }) {
  return (
    <div className="space-y-4">
      {incidents.map((incident) => (
        <Link key={incident.id} href={`/case/${incident.facilityId}`}>
          <Card className="cursor-pointer hover:bg-muted/20 transition-colors border-border/50 hover:border-border">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="font-mono text-xs text-muted-foreground">{new Date(incident.date).toISOString().split('T')[0]}</div>
                <SeverityBadge severity={incident.severity} />
              </div>
              <h3 className="font-medium text-foreground mb-1">{incident.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{incident.summary}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}