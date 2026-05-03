# Threat Model

## Project Overview

This project is a pnpm workspace monorepo for a TypeScript application. The production-relevant deployables are an Express 5 API server in `artifacts/api-server` and a React/Vite single-page application in `artifacts/carbon-crime-scene`. Shared packages include an OpenAPI spec in `lib/api-spec`, generated API/Zod clients in `lib/api-client-react` and `lib/api-zod`, and a PostgreSQL/Drizzle package in `lib/db`.

The current product surface is mostly a public demonstration/MVP called Carbon Crime Scene. The frontend renders simulated facility and incident data from local static TypeScript data. The backend currently exposes only a public health endpoint, `GET /api/healthz`, under the `/api` prefix. There is no implemented user authentication, authorization, file upload, payment, webhook, or persisted application data model beyond the placeholder database package.

Production assumptions for security scans: the mockup sandbox is development-only and is not deployed to production; production sets `NODE_ENV=production`; deployed Replit applications receive platform-managed TLS, certificate renewal, and HTTPS transport protection.

## Assets

- **Application availability** -- the public frontend and health endpoint should remain available and should not be trivially exhaustible by malformed requests.
- **Application secrets** -- `DATABASE_URL`, future API keys, and server environment variables must remain server-side and must not be exposed in client bundles or logs.
- **Future database contents** -- the Drizzle/PostgreSQL package is currently a placeholder, but any future tables may contain user, business, or telemetry data and must be accessed through parameterized ORM/query APIs.
- **Public application content and telemetry claims** -- current facility and incident data is simulated public content; future live satellite/telemetry integrations may become sensitive or commercially valuable.
- **Logs** -- production logs should not contain credentials, session cookies, bearer tokens, or sensitive request/response data.

## Trust Boundaries

- **Browser to frontend bundle** -- users fully control their browser, URL path, and client-side state. React-rendered data must not rely on client-side checks for security decisions.
- **Browser to API (`/api`)** -- all HTTP requests to Express are untrusted. The API must validate request bodies, query strings, headers, and route parameters before using them.
- **API to PostgreSQL** -- the backend can connect to PostgreSQL through `DATABASE_URL`. Any future queries must be parameterized and must enforce authorization in the API layer before returning database rows.
- **API to generated contract packages** -- OpenAPI, generated Zod schemas, and generated clients define expected request/response shapes. Contract validation helps but does not replace authorization or business-rule enforcement.
- **Server to external services** -- no production external APIs are currently called. Future satellite, emissions, auth, payment, object storage, or webhook integrations will create new trust boundaries requiring signature verification, URL allowlists, timeouts, and secret handling.
- **Public vs authenticated/admin surfaces** -- the current application is public-only. If authenticated or admin surfaces are added, server-side middleware must enforce those boundaries; frontend routing alone is not sufficient.
- **Production vs development-only tooling** -- `artifacts/mockup-sandbox`, Vite dev plugins, workflow logs, local state, and attached prompt assets are development artifacts. They should be ignored for production vulnerability reporting unless a production path demonstrably serves or executes them.

## Scan Anchors

- Production API entry points: `artifacts/api-server/src/index.ts`, `artifacts/api-server/src/app.ts`, and `artifacts/api-server/src/routes/`.
- Current API surface: only `GET /api/healthz` in `artifacts/api-server/src/routes/health.ts`; OpenAPI definition is `lib/api-spec/openapi.yaml`.
- Production frontend entry points: `artifacts/carbon-crime-scene/src/main.tsx`, `artifacts/carbon-crime-scene/src/App.tsx`, and page/component files under `artifacts/carbon-crime-scene/src/`.
- Shared data/client packages: `lib/api-client-react/src/custom-fetch.ts`, `lib/api-zod/src/`, and `lib/db/src/index.ts`.
- Highest-risk areas if expanded: new Express routes, auth middleware, database schema/query code, user-controlled rendering, external URL fetching, file uploads, and webhook handlers.
- Dev-only areas: `artifacts/mockup-sandbox`, Vite dev/preview behavior, `.local/`, workflow logs, and generated build/node_modules artifacts.

## Threat Categories

### Spoofing

The current app has no accounts or protected operations, so user impersonation risk is low today. If authentication is introduced, every protected API route must validate a server-side session or token, reject unsigned or expired credentials, and avoid trusting user identity values supplied only by the client.

### Tampering

Current facility and incident content is static in the frontend bundle, so user tampering does not affect server-side state. Future routes that create or update incidents, telemetry records, or administrative content must validate all request payloads with Zod or equivalent schemas and enforce business rules server-side rather than trusting the React client.

### Information Disclosure

Current public content is intentionally visible, and the health endpoint only returns `{ status: "ok" }`. The API must continue avoiding stack traces, environment variables, database errors, secrets, cookies, or bearer tokens in responses and logs. The existing logger redacts authorization and cookie headers; future logging should preserve that guarantee for new sensitive fields.

### Denial of Service

The API is small and currently uses Express JSON/urlencoded parsing with framework defaults. Future public endpoints, expensive database queries, external API calls, or upload paths must use bounded request sizes, rate limiting where appropriate, pagination, timeouts, and defensive error handling.

### Elevation of Privilege

There is no role model or privileged operation today. If admin or authenticated features are added, authorization must be enforced in Express middleware/handlers and all database reads/writes must be scoped to the acting user or role. Drizzle/SQL usage must remain parameterized to prevent injection-based privilege escalation.

### Security Misconfiguration

Production must run with `NODE_ENV=production` so development-only Vite plugins and mockup tooling are not enabled. CORS is currently permissive on a health-only API; if credentialed or sensitive endpoints are added, CORS should be narrowed to expected origins and credentials behavior should be explicitly configured. The platform provides TLS for deployed traffic, so scans should not report missing in-app certificate management as a vulnerability.
