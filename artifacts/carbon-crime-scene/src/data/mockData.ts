export type Severity = "low" | "medium" | "high" | "critical";
export type Status = "Under Watch" | "Suspicious" | "Improving" | "Critical";
export type Confidence = "Low" | "Medium" | "High";

export interface Facility {
  id: string;
  name: string;
  type: string;
  country: string;
  lat: number;
  lng: number;
  description: string;
  status: Status;
  anomalyScore: number;
  severity: Severity;
}

export interface Incident {
  id: string;
  facilityId: string;
  title: string;
  date: string;
  anomalyScore: number;
  severity: Severity;
  summary: string;
  possibleCause: string;
  confidence: Confidence;
  verdict: string;
}

export const mockFacilities: Facility[] = [
  {
    id: "fac-1",
    name: "Delta Refinery",
    type: "Refinery",
    country: "UAE",
    lat: 24.4539,
    lng: 54.3773,
    description: "Major refining complex with persistent thermal anomalies detected off-hours.",
    status: "Suspicious",
    anomalyScore: 88,
    severity: "high",
  },
  {
    id: "fac-2",
    name: "East Steel Works",
    type: "Steel Plant",
    country: "Germany",
    lat: 51.4818,
    lng: 7.2162,
    description: "Industrial steel production facility showing irregular heat plumes.",
    status: "Under Watch",
    anomalyScore: 45,
    severity: "medium",
  },
  {
    id: "fac-3",
    name: "North Basin Gas Field",
    type: "Oil & Gas",
    country: "Algeria",
    lat: 28.0339,
    lng: 1.6596,
    description: "Remote gas extraction site with suspected continuous flaring.",
    status: "Critical",
    anomalyScore: 95,
    severity: "critical",
  },
  {
    id: "fac-4",
    name: "Port Meridian Terminal",
    type: "Port",
    country: "Singapore",
    lat: 1.2655,
    lng: 103.8200,
    description: "Logistics hub. Thermal data suggests unverified operational events.",
    status: "Improving",
    anomalyScore: 30,
    severity: "low",
  },
  {
    id: "fac-5",
    name: "Red Valley Cement",
    type: "Cement Plant",
    country: "Turkey",
    lat: 38.4192,
    lng: 27.1287,
    description: "Cement production facility with repeated weekend heat spikes.",
    status: "Suspicious",
    anomalyScore: 78,
    severity: "high",
  },
  {
    id: "fac-6",
    name: "NovaGrid Data Center",
    type: "Data Center",
    country: "Netherlands",
    lat: 52.3676,
    lng: 4.9041,
    description: "Large data center. Recent data shows sudden thermal ramp-up.",
    status: "Under Watch",
    anomalyScore: 60,
    severity: "medium",
  },
  {
    id: "fac-7",
    name: "Silesia Power One",
    type: "Power Plant",
    country: "Poland",
    lat: 50.2649,
    lng: 19.0238,
    description: "Coal power plant exhibiting sustained elevated output beyond reported figures.",
    status: "Critical",
    anomalyScore: 92,
    severity: "critical",
  },
  {
    id: "fac-8",
    name: "Gulf Coast Processing",
    type: "Refinery",
    country: "USA",
    lat: 29.7604,
    lng: -95.3698,
    description: "Processing facility with anomalous heat plume patterns over past month.",
    status: "Suspicious",
    anomalyScore: 85,
    severity: "high",
  },
  {
    id: "fac-9",
    name: "Deccan Cement Corp",
    type: "Cement Plant",
    country: "India",
    lat: 17.3850,
    lng: 78.4867,
    description: "Manufacturing unit showing unusual production pattern during nights.",
    status: "Under Watch",
    anomalyScore: 55,
    severity: "medium",
  }
];

export const mockIncidents: Incident[] = [
  {
    id: "inc-1",
    facilityId: "fac-1",
    title: "Suspicious Night Heat Spike",
    date: "2023-10-15T02:30:00Z",
    anomalyScore: 88,
    severity: "high",
    summary: "Significant thermal bloom detected outside of reported operational hours.",
    possibleCause: "Irregular night operations",
    confidence: "High",
    verdict: "Suspicious"
  },
  {
    id: "inc-2",
    facilityId: "fac-3",
    title: "Continuous Flare Signature",
    date: "2023-10-12T14:00:00Z",
    anomalyScore: 95,
    severity: "critical",
    summary: "Satellite imagery confirms sustained high-intensity heat source consistent with flaring.",
    possibleCause: "Possible flaring",
    confidence: "High",
    verdict: "Suspicious"
  },
  {
    id: "inc-3",
    facilityId: "fac-5",
    title: "Repeated Weekend Activity",
    date: "2023-10-08T22:15:00Z",
    anomalyScore: 78,
    severity: "high",
    summary: "Thermal signatures indicate production activity during non-working days.",
    possibleCause: "Production ramp-up",
    confidence: "Medium",
    verdict: "Needs further review"
  },
  {
    id: "inc-4",
    facilityId: "fac-2",
    title: "Sudden Thermal Ramp-Up",
    date: "2023-10-01T09:45:00Z",
    anomalyScore: 45,
    severity: "medium",
    summary: "Rapid increase in heat output observed, though within operational limits.",
    possibleCause: "Equipment stress",
    confidence: "Medium",
    verdict: "Likely operational anomaly"
  },
  {
    id: "inc-5",
    facilityId: "fac-7",
    title: "Sustained Elevated Output",
    date: "2023-09-28T18:00:00Z",
    anomalyScore: 92,
    severity: "critical",
    summary: "Prolonged high thermal emissions contradicting official downtime reports.",
    possibleCause: "Irregular night operations",
    confidence: "High",
    verdict: "Suspicious"
  },
  {
    id: "inc-6",
    facilityId: "fac-8",
    title: "Anomalous Heat Plume",
    date: "2023-09-25T11:20:00Z",
    anomalyScore: 85,
    severity: "high",
    summary: "Large spread of heat detected outside standard processing zones.",
    possibleCause: "Waste heat leakage",
    confidence: "High",
    verdict: "Needs further review"
  },
  {
    id: "inc-7",
    facilityId: "fac-9",
    title: "Unusual Production Pattern",
    date: "2023-09-20T04:10:00Z",
    anomalyScore: 55,
    severity: "medium",
    summary: "Cyclical thermal spikes inconsistent with reported steady-state operations.",
    possibleCause: "Unverified operational event",
    confidence: "Low",
    verdict: "Inconclusive"
  },
  {
    id: "inc-8",
    facilityId: "fac-4",
    title: "Off-Hours Thermal Burst",
    date: "2023-09-15T01:05:00Z",
    anomalyScore: 30,
    severity: "low",
    summary: "Short-lived thermal event recorded during night shift.",
    possibleCause: "Unverified operational event",
    confidence: "Low",
    verdict: "Activity appears reduced"
  },
  {
    id: "inc-9",
    facilityId: "fac-6",
    title: "Sudden Thermal Ramp-Up",
    date: "2023-09-10T16:30:00Z",
    anomalyScore: 60,
    severity: "medium",
    summary: "Unexpected heat generation from server cooling units.",
    possibleCause: "Equipment stress",
    confidence: "Medium",
    verdict: "Likely operational anomaly"
  },
  {
    id: "inc-10",
    facilityId: "fac-1",
    title: "Possible Repeated Flaring",
    date: "2023-09-05T20:45:00Z",
    anomalyScore: 87,
    severity: "high",
    summary: "Second major heat event in the same sector within 30 days.",
    possibleCause: "Possible flaring",
    confidence: "High",
    verdict: "Suspicious"
  }
];