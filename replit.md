# Amrin Global

Ultra-premium China-to-India B2B import/export platform website for Amrin Global — a luxury international logistics corporation.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at /api)
- `pnpm --filter @workspace/amrin-global run dev` — run the frontend (port 21048, proxied at /)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, framer-motion, wouter, shadcn/ui, Recharts
- API: Express 5 + pino logging
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/amrin-global/` — React/Vite frontend (preview path: `/`)
- `artifacts/api-server/` — Express API server (preview path: `/api`)
- `lib/api-spec/openapi.yaml` — OpenAPI contract (source of truth)
- `lib/api-client-react/src/generated/` — generated React Query hooks
- `lib/api-zod/src/generated/` — generated Zod validators
- `lib/db/src/schema/` — Drizzle ORM table definitions

## Database Schema

- `quotes` — trade quote requests with auto cost/duty estimation
- `inquiries` — contact/inquiry form submissions  
- `shipments` — shipment tracking data with JSON events array
- `services` — service offerings (seeded: 8 services)

Demo tracking numbers: **AG-2025-001** (in customs, Mumbai) and **AG-2025-002** (sourcing, Guangzhou)

## Architecture decisions

- Contract-first: OpenAPI spec → Orval codegen → React Query hooks + Zod validators
- api-zod index.ts exports only from `./generated/api` (not `./generated/types`) to avoid naming conflicts with Zod body schemas
- `orval.config.ts` has `schemas` option removed from zod target to prevent duplicate TypeScript type generation
- framer-motion `ease` strings in variants must use `as const` to satisfy strict Variant type
- SVG `<animate>` uses `begin` attribute (not `delay`) for timing offset

## Product

- **Homepage**: Ultra-luxury split hero with animated China→India SVG trade route, floating glass cards, animated counters, 8-service grid, China specialization section, 6-step process timeline, infinite-scroll testimonials, premium CTA
- **Loading Screen**: 1.8s animated intro with letter-by-letter logo reveal, trade route animation, luxury progress bar
- **Custom Cursor**: Dual-ring spring-physics cursor on desktop
- **Page Transitions**: framer-motion AnimatePresence fade between all routes
- **8 Pages**: Home, Services, China Sourcing, Tracking, Quote (multi-step), Trade Intelligence, About, Contact
- **API**: Quotes (with cost estimation), Inquiries, Shipment Tracking, Trade Stats, Services

## User preferences

- Brand colors must be used exactly: #142334 (Dark Gunmetal), #C9AD98 (Rodeo Dust), #EAE3E0 (Platinum), #F9F6EE (Spring Wood)
- No emojis anywhere in the UI
- Premium feel throughout — not a cheap shipping website
- Sharp corners (border-radius: 0) for corporate look
- Playfair Display for headings, Inter for body

## Gotchas

- Always run `pnpm --filter @workspace/api-spec run codegen` after modifying `openapi.yaml`
- After codegen, manually fix `lib/api-zod/src/index.ts` to only export from `./generated/api` (orval regenerates it with extra exports)
- The testimonials infinite-scroll uses CSS `@keyframes scrollLeft` defined in index.css
- Loading screen shows on every fresh page load (1.8s) — this is intentional UX
- The screenshot tool always captures the loading screen since it reloads fresh

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
