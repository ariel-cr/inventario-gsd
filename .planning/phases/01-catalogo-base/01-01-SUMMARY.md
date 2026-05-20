---
phase: 01-catalogo-base
plan: 01
subsystem: fullstack
tags: [nextjs, nestjs, mongodb, mongoose, monorepo, seed, rest]
requires: []
provides:
  - Monorepo base with Next.js frontend and NestJS backend
  - MongoDB-backed product create/list API with automatic seed
  - Administrative shell with Productos and Nuevo producto routes
affects: [ui, api, database, products, catalog]
tech-stack:
  added: [next, react, nestjs, mongoose, mongodb-memory-server, jest]
  patterns: [npm workspaces monorepo, server-rendered catalog fetch, backend seed on empty collection]
key-files:
  created:
    - package.json
    - apps/web/src/app/productos/page.tsx
    - apps/web/src/components/product-form.tsx
    - apps/api/src/products/products.controller.ts
    - apps/api/src/products/products.service.ts
    - apps/api/src/seed/seed.service.ts
  modified:
    - .planning/config.json
key-decisions:
  - "Configured workflow.use_worktrees=false because Codex execute-phase fails closed when worktree isolation is left enabled."
  - "Replaced next/font runtime fetching with local font-family fallbacks so production build does not depend on external font downloads."
  - "Pinned mongodb-memory-server to 127.0.0.1 in tests to avoid sandbox permission errors during ephemeral Mongo startup."
patterns-established:
  - "Frontend talks to backend through a thin src/lib/api.ts wrapper."
  - "Seed data is inserted at backend module startup only when the products collection is empty."
requirements-completed: [PROD-01, PROD-03, PROD-04, PROD-05, UI-01, UI-02]
duration: 54min
completed: 2026-05-20
---

# Phase 01: Catalogo Base Summary

**Next.js + NestJS monorepo with Mongo-backed product create/list flow, seed bootstrap, and admin shell for catalog management**

## Performance

- **Duration:** 54 min
- **Started:** 2026-05-20T04:28:41Z
- **Completed:** 2026-05-20T05:22:00Z
- **Tasks:** 3
- **Files modified:** 33

## Accomplishments
- Monorepo base ready with root workspaces, local Mongo compose setup, and project documentation.
- Backend product slice implemented with real persistence, automatic seed, and passing e2e coverage for list/create.
- Frontend admin shell and base create/list catalog flow connected to the live API and passing production build.

## Task Commits

Each task was committed atomically:

1. **Task 1-3: Walking skeleton scaffold, backend slice, and frontend wiring** - `19cff33` (feat)
2. **Plan summary close-out** - committed in the docs close-out commit for this summary

## Files Created/Modified
- `package.json` - Root workspace scripts for web and api apps
- `docker-compose.yml` - Local MongoDB service for development
- `apps/web/src/app/layout.tsx` - Administrative shell with fixed sidebar and main panel
- `apps/web/src/app/productos/page.tsx` - Product catalog page backed by API data
- `apps/web/src/app/nuevo-producto/page.tsx` - Product creation route
- `apps/web/src/components/product-form.tsx` - Base product form and submit flow
- `apps/web/src/lib/api.ts` - Shared frontend API client for list/create products
- `apps/api/src/products/products.controller.ts` - REST endpoints for list/create products
- `apps/api/src/products/products.service.ts` - Product persistence and seed support
- `apps/api/src/products/schemas/product.schema.ts` - Mongo product schema
- `apps/api/src/seed/seed.service.ts` - Automatic demo-product seed logic
- `apps/api/test/products.e2e-spec.ts` - Backend verification for list/create behavior

## Decisions Made
- Disabled worktree isolation in project config because Codex execute-phase requires `workflow.use_worktrees=false`.
- Used local CSS font-family fallbacks instead of runtime Google font fetching to keep builds deterministic in this environment.
- Adjusted the e2e test harness to bind the in-memory Mongo server on `127.0.0.1` and fixed the `supertest` import format for Jest.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Fixed backend e2e harness portability**
- **Found during:** Task 2 (Backend product skeleton with seed, create, and list)
- **Issue:** `mongodb-memory-server` failed to start under sandbox defaults and the `supertest` default import shape was incompatible with the Jest runtime.
- **Fix:** Bound the memory server to `127.0.0.1`, guarded teardown, and switched to namespace import for `supertest`.
- **Files modified:** `apps/api/test/products.e2e-spec.ts`
- **Verification:** `npm --workspace apps/api run test:e2e -- products` passes
- **Committed in:** `19cff33` (part of implementation commit)

**2. [Rule 3 - Blocking] Removed external font dependency from Next build**
- **Found during:** Task 3 (Frontend create/list flow wiring)
- **Issue:** The initial layout used `next/font/google`, which can block deterministic builds in restricted environments.
- **Fix:** Replaced remote font loading with explicit local font-family fallbacks while preserving the UI contract typography intent.
- **Files modified:** `apps/web/src/app/layout.tsx`
- **Verification:** `npm --workspace apps/web run build` passes
- **Committed in:** `19cff33` (part of implementation commit)

---

**Total deviations:** 2 auto-fixed (2 blocking)
**Impact on plan:** Both fixes were environment-specific and necessary for reliable verification. No product scope changed.

## Issues Encountered
- `npm install` initially left a partial workspace symlink state (`node_modules/web` EEXIST); clearing the partial install and reinstalling resolved it.
- Full interactive verification of the local end-to-end flow was not performed inside this environment because the task focused on automated build/test proof and not on keeping long-running dev servers open.

## User Setup Required

None - no external service configuration required beyond the documented local `.env` values and Mongo instance in `docker-compose.yml`.

## Next Phase Readiness
- Plan `01-02` can now build on a stable full-stack skeleton with real product persistence.
- Backend and frontend verification commands are in place for the next refinement pass.
- Remaining concern: manual UI smoke check of the live create/list flow is still advisable once the refined catalog UI is complete.

---
*Phase: 01-catalogo-base*
*Completed: 2026-05-20*
