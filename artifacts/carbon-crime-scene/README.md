# Carbon Crime Scene

> **Carbon emissions are invisible. Evidence shouldn't be.**
>
> A forensic intelligence platform that turns suspicious industrial heat activity into public, shareable climate evidence.

---

## 1. The Problem

Most carbon-intensive activity is **functionally invisible to the public**:

- Refineries, steel plants, cement kilns, gas fields, ports, and data centers can release or waste enormous amounts of energy without anyone outside the operator ever seeing it.
- Official emissions reports are **self-reported, delayed by months, and aggregated** — they hide the operational events that matter most (night-time spikes, unannounced restarts, repeated flaring, sudden ramp-ups).
- Journalists, NGOs, regulators, and ESG analysts do not have a fast way to ask: *"Did something unusual just happen at this facility?"*

The story disappears before anyone can investigate it.

## 2. The Solution

**Carbon Crime Scene** treats every industrial hotspot like a crime scene and every thermal anomaly like evidence.

It transforms raw thermal-satellite-style signals into **investigation-ready case files**:

- A live **Hotspot Radar** showing facilities ranked by anomaly score
- A **Satellite Scan Mode** that sweeps the map and locks onto the top 3 most suspicious sites
- Per-facility **Case Files** with before/after thermal evidence, 7-day trend, incident timeline, anomaly bar, possible explanations, and an AI-generated investigation summary
- A **Carbon Receipt** — a premium, shareable evidence card with serial number, barcode signature, classified stamp, and disclaimer — designed to be screenshotted and posted

The product position is deliberately not "another climate dashboard." It is a **forensic evidence platform for carbon accountability**.

> Suspicion is not a verdict. It is where investigation begins.

## 3. Tech Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **React 18 + Vite 7** (TypeScript, strict) | Fast HMR, instant feedback for buildathon iteration |
| Routing | **wouter** | Tiny, hook-based, no React Router overhead |
| Styling | **Tailwind CSS v4** + custom CSS layer | Utility speed + custom forensic motion (scanlines, vignette, perforated edges, classified stamp) |
| UI primitives | **shadcn/ui + Radix** | Accessible dialog, tooltip, popover |
| Animation | **framer-motion** | Scan-line sweep, hotspot pulses, top-3 reveal, modal stage transitions |
| Charts | **recharts** | 7-day thermal trend with anomaly threshold |
| Notifications | **sonner** | Toasts for receipt actions |
| Fonts | **Inter** (UI), **Instrument Serif** (display italic accents), **JetBrains Mono** (forensic labels) | Editorial + technical contrast |
| Type safety | TypeScript across the board, validated via `pnpm exec tsc --noEmit` | Zero runtime field guesses |
| Workspace | **pnpm monorepo** with artifact routing | Shared `api-server`, isolated artifact builds |

No backend dependency for the demo — everything renders from typed mock data so the buildathon judging environment is deterministic.

## 4. Mock Data Disclaimer

Every facility, anomaly score, thermal frame, AI summary, and "Carbon Receipt" in this build is **simulated for demonstration purposes**.

- Coordinates and facility names resemble real industrial sites for narrative plausibility, but the thermal events shown are **not based on real satellite observations**.
- The AI Investigation Summary text is generated from the same mock dataset, not from a live model.
- The product is designed to integrate with real thermal-satellite providers (see §6) — but in this build, **no real telemetry is consumed and no operator is being accused of anything.**

The disclaimer is also rendered inside the app footer, every Case File, and every Carbon Receipt:

> "All thermal observations and anomaly classifications shown are simulated for demonstration purposes only. Carbon Crime Scene is designed to integrate with real satellite thermal data (e.g. SatVu) in production. Suspicion is not a verdict — every case is intended for human investigation, not automatic accusation."

## 5. Demo Flow (≈ 90 seconds)

1. **Landing page** (`/`) — Open the hero. Read the one-line pitch: *"Expose invisible emissions."* Note the live forensic intelligence framing, stats ticker, "How it works" 3-step pipeline, and recent case file cards.
2. **Hotspot Radar** (`/radar`) — Click **Launch Investigation** in the navbar. The radar shows 6 facilities with severity-coded glowing dots, live stats, and type filters.
3. **🛰️ Satellite Scan Mode** — Click **SCAN FACILITIES** (top right). A bright scan line sweeps the map, hotspots intensify, the HUD shows `SATELLITE SCAN · ACTIVE · SWIR · 1064nm`, and progress ticks 0→100%. After ~3 seconds the right panel flips to **Top 3 Suspicious Facilities** with rank, anomaly score, severity gradient rail, and Investigate links. Matching dots on the map gain glowing primary rings + score chips.
4. **Case File** (`/case/delta-refinery`) — Click rank #1 or any radar dot. The case file shows: anomaly score 91/100 · CRITICAL · CASE #001 · Confidence HIGH, Evidence Board with before/after thermal frames + confidence bar, 7-day Thermal Trend with anomaly threshold, Incident Timeline, Verdict Panel with anomaly meter, Possible Explanations chips, and AI Investigation Summary panel.
5. **Carbon Receipt** — Click **Generate Carbon Receipt**. A 5-stage forensic pipeline animates ("INITIALIZING FORENSIC PIPELINE → COMPILING EVIDENCE PACKAGE → SIGNING CARBON RECEIPT"), then reveals a premium evidence card: thermal gradient bars, perforated edges, "EVIDENCE" watermark, animated CLASSIFIED stamp, deterministic barcode + signature hash, monospace ledger, and Copy Link / Download / Share / Close actions.
6. **Case Feed** (`/cases`) — All 10 incidents in a searchable, severity-filterable evidence ledger.
7. **About** (`/about`) — Operating principles + how it works.

Total: 5 pages, 6 facilities, 10 incidents, 1 dramatic scan, 1 shareable receipt.

## 6. Future SatVu Integration Plan

The mock pipeline mirrors what a real **SatVu** (or equivalent SWIR thermal satellite provider) integration would look like, so the swap is mechanical, not architectural.

### Phase 1 — Real telemetry ingestion

- Replace `src/data/mockData.ts` with a typed client backed by SatVu's High-Resolution Thermal Imagery API.
- Schedule per-facility revisit cadence (SatVu offers sub-daily SWIR captures globally).
- Persist raw frames to object storage; persist parsed observations to Postgres via the existing `@workspace/api-server` Drizzle/OpenAPI stack.

### Phase 2 — Real anomaly scoring

- Compute per-facility **thermal baseline** from a rolling 30/60/90-day window.
- Score each new frame on **Δ vs. baseline**, **time-of-day deviation**, **flare-point density**, and **operator-disclosed schedule overlap**.
- Map continuous score → discrete severity (Low / Medium / High / Critical) with the same UI contract already in place.

### Phase 3 — Real AI Investigation Summary

- Feed structured anomaly metadata + facility profile + recent operator filings (10-K, EU ETS, EPA) into an LLM with a forensic-tone system prompt.
- Cache summaries; include source citations in the Carbon Receipt.

### Phase 4 — Real Carbon Receipts

- Sign each receipt with a server-side key; expose a public verification endpoint (`/r/<receipt-id>`).
- Render to PNG/PDF server-side for share-ready exports.
- Add a public archive of issued receipts as an open accountability ledger.

### Phase 5 — Beyond SatVu

- Cross-reference SatVu SWIR with Sentinel-2/Landsat thermal, NOAA VIIRS night-fire, ESA TROPOMI methane, and AIS shipping data to widen evidence coverage beyond a single sensor.

## 7. Running Locally

This artifact lives inside a pnpm monorepo. From the repo root:

```bash
pnpm install
# the carbon-crime-scene workflow auto-binds to $PORT
# in Replit, just open the preview pane (artifact: Carbon Crime Scene)
```

Quality gates:

```bash
# typecheck this artifact
cd artifacts/carbon-crime-scene && pnpm exec tsc --noEmit

# typecheck everything (libs first, then leaves)
pnpm run typecheck
```

## 8. Project Structure

```
artifacts/carbon-crime-scene/
├── src/
│   ├── App.tsx                       # routes + global cinematic overlays
│   ├── index.css                     # Tailwind v4 + forensic theme
│   ├── data/mockData.ts              # 6 facilities, 10 incidents (typed)
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── HotspotRadar.tsx          # ⬅ Satellite Scan Mode lives here
│   │   ├── CaseFeedPage.tsx
│   │   ├── FacilityDetail.tsx        # case file shell
│   │   └── AboutPage.tsx
│   ├── components/
│   │   ├── dashboard/
│   │   │   ├── HotspotMap.tsx        # radar + animated scan sweep
│   │   │   └── CaseFeed.tsx
│   │   ├── case/
│   │   │   ├── EvidenceBoard.tsx     # before/after thermal
│   │   │   ├── ThermalChart.tsx      # 7-day trend
│   │   │   ├── IncidentTimeline.tsx
│   │   │   ├── VerdictPanel.tsx
│   │   │   ├── PossibleExplanations.tsx
│   │   │   └── CarbonReceiptModal.tsx# the premium evidence card
│   │   ├── layout/{Navbar,Footer}.tsx
│   │   └── ui/*                      # shadcn primitives
│   └── ...
└── README.md  ⬅ you are here
```

## 9. Operating Principles

- **Most emissions are invisible. Evidence shouldn't be.**
- **Suspicion is not a verdict. It is where investigation begins.**
- **Public climate accountability starts with visible proof.**
- **Industrial heat can be investigated.**

---

Built for the buildathon. Designed to keep going after it.
