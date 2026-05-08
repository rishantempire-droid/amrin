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
- `suppliers` — Chinese supplier network with verification status and ratings
- `products` — product catalog linked to suppliers (MOQ, pricing, lead times)
- `clients` — CRM table for leads, active clients, VIP clients
- `blog_posts` — SEO blog content (category, slug, published flag)

Demo tracking numbers: **AG-2025-001** (in customs, Mumbai) and **AG-2025-002** (sourcing, Guangzhou)

## Architecture decisions

- Contract-first: OpenAPI spec → Orval codegen → React Query hooks + Zod validators
- api-zod index.ts exports only from `./generated/api` (not `./generated/types`) to avoid naming conflicts with Zod body schemas
- `orval.config.ts` has `schemas` option removed from zod target to prevent duplicate TypeScript type generation
- framer-motion `ease` strings in variants must use `as const` to satisfy strict Variant type
- SVG `<animate>` uses `begin` attribute (not `delay`) for timing offset
- Admin.tsx uses explicit `AdminStats` type import (not `ReturnType<typeof useGetAdminStats>["data"]`) to avoid TS2339 on `{}` inference

## Product

### Public Pages (10 total)
- **Homepage**: Ultra-luxury split hero with animated China→India SVG trade route, floating glass cards, animated counters, 8-service grid, China specialization section, 6-step process timeline, infinite-scroll testimonials, premium CTA
- **Services, China Sourcing, Tracking, Quote, Contact, Trade Intelligence, About** — full pages wired to live API
- **Blog** — SEO content hub with 6 seeded posts, featured article layout, category browse
- **Admin Dashboard** — enterprise panel at `/admin` with full CRUD for all entities

### Admin Dashboard (`/admin`)
- **Dashboard** — live stats across all entities, platform status
- **Shipment Management** — create, view, update shipment status
- **Quote Review** — view all quotes, approve/reject with one click
- **Inquiry CRM** — contact form responses with status pipeline (new → in_review → responded → closed)
- **Supplier Network** — 6 seeded Chinese suppliers, add/search/verify
- **Client CRM** — 6 seeded Indian clients (lead/active/vip), add/search
- **Blog & CMS** — publish new posts from the admin UI
- **Analytics** — conversion rates, delivery metrics, operations breakdown

### API Endpoints
- `/api/quotes` — GET (list), POST (create), PATCH /:id/status
- `/api/inquiries` — GET (list), POST (create), PATCH /:id/status
- `/api/tracking/:trackingNumber` — GET
- `/api/shipments` — GET (list), POST (create), PATCH /:trackingNumber/status
- `/api/stats/overview` — public trade stats
- `/api/stats/admin` — live admin dashboard stats
- `/api/services` — GET list
- `/api/suppliers` — GET (list), POST (create), PATCH /:id
- `/api/products` — GET (list), POST (create)
- `/api/clients` — GET (list), POST (create), PATCH /:id
- `/api/blog` — GET (published list), POST (create), GET /:slug
- `/api/currency/rates` — live USD exchange rates (6h cache, fallback to static)

### Loading Screen & UX
- **Loading Screen**: 1.8s animated intro with letter-by-letter logo reveal, trade route animation, luxury progress bar
- **Custom Cursor**: Dual-ring spring-physics cursor on desktop
- **Page Transitions**: framer-motion AnimatePresence fade between all routes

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
- Admin page at `/admin` has no auth gate — it's a management interface (auth can be added later)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
