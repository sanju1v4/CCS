export type Severity = "Low" | "Medium" | "High" | "Critical";
export type Status = "Suspicious" | "Under Watch" | "Critical" | "Improving";
export type Confidence = "Low" | "Medium" | "High";

export interface Facility {
  id: string;
  name: string;
  type: string;
  country: string;
  city: string;
  lat: number;
  lng: number;
  description: string;
  status: Status;
  anomalyScore: number;
  severity: Severity;
  riskLevel: "Low" | "Medium" | "High";
  lastIncidentDate: string;
  baselineTemp: number;
  currentTemp: number;
  confidence: Confidence;
}

export interface Incident {
  id: string;
  caseNumber: string;
  facilityId: string;
  title: string;
  date: string;
  time: string;
  anomalyScore: number;
  severity: Severity;
  confidence: Confidence;
  possibleCause: string;
  verdict: string;
  summary: string;
  aiSummary: string;
  timeline: string[];
  trend: number[];
}

export const facilities: Facility[] = [
  {
    id: "delta-refinery",
    name: "Delta Refinery",
    type: "Refinery",
    country: "United Arab Emirates",
    city: "Ruwais Industrial Zone",
    lat: 24.1102,
    lng: 52.7306,
    description:
      "Large coastal refinery complex with repeated thermal activity across processing units and storage infrastructure.",
    status: "Suspicious",
    anomalyScore: 91,
    severity: "Critical",
    riskLevel: "High",
    lastIncidentDate: "2026-04-28",
    baselineTemp: 62,
    currentTemp: 89,
    confidence: "High",
  },
  {
    id: "east-steel-works",
    name: "East Steel Works",
    type: "Steel Plant",
    country: "Germany",
    city: "Duisburg",
    lat: 51.4344,
    lng: 6.7623,
    description:
      "Integrated steel production site with high-temperature industrial processes and visible production-linked heat patterns.",
    status: "Under Watch",
    anomalyScore: 78,
    severity: "High",
    riskLevel: "Medium",
    lastIncidentDate: "2026-04-24",
    baselineTemp: 57,
    currentTemp: 74,
    confidence: "Medium",
  },
  {
    id: "north-basin-gas",
    name: "North Basin Gas Field",
    type: "Oil & Gas",
    country: "Algeria",
    city: "Hassi Messaoud Region",
    lat: 31.6739,
    lng: 6.0729,
    description:
      "Remote oil and gas production region with recurring point-source heat events consistent with flare-like activity.",
    status: "Critical",
    anomalyScore: 95,
    severity: "Critical",
    riskLevel: "High",
    lastIncidentDate: "2026-04-30",
    baselineTemp: 49,
    currentTemp: 93,
    confidence: "High",
  },
  {
    id: "port-meridian",
    name: "Port Meridian Terminal",
    type: "Port",
    country: "Singapore",
    city: "Jurong Island",
    lat: 1.2644,
    lng: 103.7042,
    description:
      "High-activity maritime and logistics terminal with industrial storage, vessel activity, and thermal infrastructure signals.",
    status: "Suspicious",
    anomalyScore: 72,
    severity: "Medium",
    riskLevel: "Medium",
    lastIncidentDate: "2026-04-21",
    baselineTemp: 44,
    currentTemp: 61,
    confidence: "Medium",
  },
  {
    id: "red-valley-cement",
    name: "Red Valley Cement",
    type: "Cement Plant",
    country: "Turkey",
    city: "Konya Province",
    lat: 37.8715,
    lng: 32.4846,
    description:
      "Cement production facility with kiln-related thermal signatures and periodic high-intensity heat events.",
    status: "Under Watch",
    anomalyScore: 83,
    severity: "High",
    riskLevel: "High",
    lastIncidentDate: "2026-04-26",
    baselineTemp: 54,
    currentTemp: 80,
    confidence: "High",
  },
  {
    id: "novagrid-data-center",
    name: "NovaGrid Data Center",
    type: "Data Center",
    country: "Netherlands",
    city: "Eemshaven",
    lat: 53.4425,
    lng: 6.8327,
    description:
      "Large-scale computing facility with detectable cooling-related thermal patterns and possible load-driven heat variation.",
    status: "Improving",
    anomalyScore: 58,
    severity: "Low",
    riskLevel: "Low",
    lastIncidentDate: "2026-04-18",
    baselineTemp: 38,
    currentTemp: 43,
    confidence: "Low",
  },
];

export const incidents: Incident[] = [
  {
    id: "incident-001",
    caseNumber: "CASE #001",
    facilityId: "delta-refinery",
    title: "Suspicious Night Heat Spike",
    date: "2026-04-28",
    time: "02:13",
    anomalyScore: 91,
    severity: "Critical",
    confidence: "High",
    possibleCause: "Possible flaring",
    verdict: "Suspicious",
    summary:
      "Thermal activity increased sharply after midnight, with concentrated heat around processing units and flare-adjacent infrastructure.",
    aiSummary:
      "Thermal activity at Delta Refinery increased significantly during night-time hours. The pattern may indicate intensified production, flare-related heat release, or an unreported operational event. Further inspection is recommended.",
    timeline: [
      "Apr 24 — Baseline thermal readings stable",
      "Apr 26 — Mild heat increase detected near processing units",
      "Apr 28 — Critical night-time heat spike recorded",
      "Apr 29 — Elevated residual activity remained visible",
      "Apr 30 — Case escalated for review",
    ],
    trend: [42, 44, 46, 49, 67, 88, 91],
  },
  {
    id: "incident-002",
    caseNumber: "CASE #002",
    facilityId: "delta-refinery",
    title: "Repeated Processing Unit Heat Pattern",
    date: "2026-04-20",
    time: "23:42",
    anomalyScore: 84,
    severity: "High",
    confidence: "Medium",
    possibleCause: "Production ramp-up",
    verdict: "Likely operational anomaly",
    summary:
      "A recurring high-temperature pattern appeared across multiple processing areas during late evening observation windows.",
    aiSummary:
      "The site shows repeated late-hour thermal activity beyond its previous baseline. While this may be normal production, the timing and intensity make it relevant for continued monitoring.",
    timeline: [
      "Apr 15 — Normal thermal baseline",
      "Apr 17 — Evening heat increase",
      "Apr 19 — Pattern repeated",
      "Apr 20 — Anomaly score crossed high threshold",
    ],
    trend: [41, 43, 47, 63, 70, 77, 84],
  },
  {
    id: "incident-003",
    caseNumber: "CASE #003",
    facilityId: "east-steel-works",
    title: "Sudden Thermal Ramp-Up",
    date: "2026-04-24",
    time: "19:30",
    anomalyScore: 78,
    severity: "High",
    confidence: "Medium",
    possibleCause: "Production ramp-up",
    verdict: "Needs further review",
    summary:
      "Steel plant thermal output increased rapidly compared with the previous seven-day baseline.",
    aiSummary:
      "East Steel Works showed a sharp rise in heat intensity consistent with increased industrial activity. The evidence does not confirm excess emissions, but the pattern deserves monitoring due to the facility's high-carbon production profile.",
    timeline: [
      "Apr 18 — Facility within normal range",
      "Apr 21 — Heat levels began increasing",
      "Apr 24 — Rapid ramp-up detected",
      "Apr 25 — Activity remained above baseline",
    ],
    trend: [50, 51, 53, 55, 64, 72, 78],
  },
  {
    id: "incident-004",
    caseNumber: "CASE #004",
    facilityId: "east-steel-works",
    title: "After-Hours Industrial Activity",
    date: "2026-04-12",
    time: "01:05",
    anomalyScore: 69,
    severity: "Medium",
    confidence: "Medium",
    possibleCause: "Irregular night operations",
    verdict: "Inconclusive",
    summary:
      "Moderate after-hours heat pattern detected in production zone during a period that usually shows reduced activity.",
    aiSummary:
      "The site displayed unusual night-time heat intensity, but the available evidence is not strong enough for a high-confidence verdict. Additional time-series data would improve confidence.",
    timeline: [
      "Apr 9 — Low night-time activity",
      "Apr 10 — No anomaly detected",
      "Apr 12 — After-hours heat detected",
      "Apr 13 — Returned near baseline",
    ],
    trend: [45, 43, 44, 46, 58, 69, 52],
  },
  {
    id: "incident-005",
    caseNumber: "CASE #005",
    facilityId: "north-basin-gas",
    title: "Possible Repeated Flaring",
    date: "2026-04-30",
    time: "03:21",
    anomalyScore: 95,
    severity: "Critical",
    confidence: "High",
    possibleCause: "Possible flaring",
    verdict: "Suspicious",
    summary:
      "Multiple high-intensity point heat sources were detected near gas field infrastructure over several nights.",
    aiSummary:
      "The thermal pattern shows recurring intense point-source heat events consistent with flare-like activity. The recurrence and intensity make this a high-priority investigation case.",
    timeline: [
      "Apr 22 — First point-source heat event detected",
      "Apr 24 — Similar night-time event repeated",
      "Apr 27 — Heat intensity increased",
      "Apr 30 — Critical flare-like signature detected",
    ],
    trend: [48, 73, 51, 78, 82, 90, 95],
  },
  {
    id: "incident-006",
    caseNumber: "CASE #006",
    facilityId: "north-basin-gas",
    title: "Remote Site Heat Persistence",
    date: "2026-04-17",
    time: "04:08",
    anomalyScore: 87,
    severity: "High",
    confidence: "High",
    possibleCause: "Possible flaring",
    verdict: "Suspicious",
    summary:
      "Heat persisted longer than expected across a remote industrial zone with limited surrounding activity.",
    aiSummary:
      "The detected heat pattern persisted across multiple observations and does not resemble temporary vehicle or ambient effects. This is a strong candidate for further emissions investigation.",
    timeline: [
      "Apr 13 — Remote zone inactive",
      "Apr 15 — New point-source heat detected",
      "Apr 16 — Heat remained visible",
      "Apr 17 — Persistence crossed alert threshold",
    ],
    trend: [39, 42, 57, 71, 79, 85, 87],
  },
  {
    id: "incident-007",
    caseNumber: "CASE #007",
    facilityId: "port-meridian",
    title: "Abnormal After-Hours Port Activity",
    date: "2026-04-21",
    time: "00:44",
    anomalyScore: 72,
    severity: "Medium",
    confidence: "Medium",
    possibleCause: "Irregular night operations",
    verdict: "Needs further review",
    summary:
      "Port terminal heat activity rose during late-night hours across vessel and logistics zones.",
    aiSummary:
      "Port Meridian Terminal showed elevated heat signatures outside typical activity windows. Possible explanations include ship idling, terminal operations, or nearby industrial activity.",
    timeline: [
      "Apr 16 — Normal port heat profile",
      "Apr 19 — Mild elevation near berth zone",
      "Apr 21 — After-hours anomaly detected",
      "Apr 22 — Moderate residual activity",
    ],
    trend: [37, 40, 42, 44, 59, 72, 63],
  },
  {
    id: "incident-008",
    caseNumber: "CASE #008",
    facilityId: "red-valley-cement",
    title: "Kiln Heat Surge",
    date: "2026-04-26",
    time: "18:12",
    anomalyScore: 83,
    severity: "High",
    confidence: "High",
    possibleCause: "Production ramp-up",
    verdict: "Likely operational anomaly",
    summary:
      "A high-temperature surge appeared around the kiln zone, significantly above recent baseline activity.",
    aiSummary:
      "Red Valley Cement displayed a clear kiln-zone heat increase. Cement production is heat-intensive, so this may indicate a production ramp-up rather than an abnormal event. The carbon relevance remains high due to the sector profile.",
    timeline: [
      "Apr 21 — Baseline kiln activity",
      "Apr 23 — Gradual heat increase",
      "Apr 26 — High thermal surge detected",
      "Apr 27 — Sustained elevated output",
    ],
    trend: [52, 55, 57, 61, 74, 83, 79],
  },
  {
    id: "incident-009",
    caseNumber: "CASE #009",
    facilityId: "red-valley-cement",
    title: "Sustained Elevated Output",
    date: "2026-04-15",
    time: "16:28",
    anomalyScore: 76,
    severity: "Medium",
    confidence: "Medium",
    possibleCause: "Production ramp-up",
    verdict: "Under watch",
    summary:
      "Thermal intensity remained above baseline for multiple consecutive observations.",
    aiSummary:
      "The facility did not show a single extreme spike, but sustained elevated output may indicate a prolonged production cycle. This pattern is useful for tracking emissions-related activity over time.",
    timeline: [
      "Apr 10 — Normal range",
      "Apr 12 — Output rose above baseline",
      "Apr 14 — Elevated thermal signature persisted",
      "Apr 15 — Case opened for monitoring",
    ],
    trend: [48, 50, 62, 65, 69, 74, 76],
  },
  {
    id: "incident-010",
    caseNumber: "CASE #010",
    facilityId: "novagrid-data-center",
    title: "Cooling Load Increase",
    date: "2026-04-18",
    time: "14:55",
    anomalyScore: 58,
    severity: "Low",
    confidence: "Low",
    possibleCause: "Equipment stress",
    verdict: "Inconclusive",
    summary:
      "Mild increase in thermal activity detected around cooling infrastructure, below high-risk threshold.",
    aiSummary:
      "NovaGrid Data Center showed a small increase in heat around likely cooling systems. Current evidence is low severity, but repeated increases could help track energy demand patterns over time.",
    timeline: [
      "Apr 12 — Stable baseline",
      "Apr 15 — Slight cooling-zone increase",
      "Apr 18 — Low-severity alert generated",
      "Apr 19 — Activity returned near baseline",
    ],
    trend: [31, 33, 34, 36, 41, 58, 42],
  },
];

// Map positions on the fake radar (percent x/y)
export const mapPositions: Record<string, { x: number; y: number }> = {
  "delta-refinery": { x: 62, y: 48 },
  "east-steel-works": { x: 47, y: 32 },
  "north-basin-gas": { x: 38, y: 54 },
  "port-meridian": { x: 74, y: 66 },
  "red-valley-cement": { x: 52, y: 44 },
  "novagrid-data-center": { x: 45, y: 24 },
};

export const POSSIBLE_CAUSES = [
  "Production ramp-up",
  "Possible flaring",
  "Waste heat leakage",
  "Irregular night operations",
  "Equipment stress",
  "Unverified operational event",
];

export const DISCLAIMER =
  "This MVP uses simulated SatVu-style thermal intelligence for demonstration purposes. Carbon Crime Scene highlights suspicious patterns for investigation and does not make final legal or regulatory determinations.";

export const getFacilityById = (id: string) =>
  facilities.find((f) => f.id === id);

export const getIncidentsByFacilityId = (facilityId: string) =>
  incidents.filter((i) => i.facilityId === facilityId);

export const getPrimaryIncidentForFacility = (facilityId: string) =>
  incidents.find((i) => i.facilityId === facilityId);

// Backward-compat aliases (old code referenced these names)
export const mockFacilities = facilities;
export const mockIncidents = incidents;
