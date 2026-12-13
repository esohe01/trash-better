# PROJECT_STATUS.md

**Project:** Trash Better  
**Current phase:** Phase 2 — Design system, app shell, front door  
**Overall status:** Phase 1 complete by owner approval, with Vercel verification deferred; starting Phase 2.  
**Last updated:** 2026-12-13

## Confirmed decisions
- Project name and tagline: **Trash Better — Your waste deserves a better destination.**
- Product: recyclable materials marketplace for individual sellers, aggregators/bulk buyers, and recycling companies.
- Users may buy and sell; roles are not mutually exclusive.
- Database provider: Neon PostgreSQL; no database work in Phase 1.
- Framework: Next.js App Router with TypeScript, ESLint, Tailwind CSS, `src/`, and `@/*` imports.
- Visual tokens: values from `STYLE.md` §2; white canvas; footer `#111713`.
- Typography: Instrument Serif and Plus Jakarta Sans loaded with `next/font/google`.
- Phase 1 defaults: Lagos State launch area, NGN, `kg`/`tonne`/`piece`/`bag`/`bundle`, negotiable or fixed per-unit pricing, no payments or delivery service.

## Current implementation
- Next.js App Router project with `src/app`, `src/components/ui`, `src/components/sections`, `src/lib`, `src/data`, `src/styles`, and `public/images`.
- Design tokens mapped into Tailwind theme colors and radii; body uses Plus Jakarta Sans and the display sample uses Instrument Serif.
- Temporary foundation page at `/` with the wordmark, Hero H1 sample, responsive glow, and primary/secondary/quiet button samples.
- `GET /api/health` returns `{ "ok": true }`.
- Scripts: `dev`, `build`, `lint`, `typecheck`, `test`, and `qa:shots`.
- Phase 1 assets copied to `public/images/`; `.env.example` documents that no variables are needed yet; `.gitignore` excludes env files except `.env.example` and `qa/`.
- No database or production integrations yet.

## Phase 1 completion
- Local `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- `main` and `phase-1-foundation` are pushed to GitHub; tag `phase-1-complete` will be created on the final Phase 1 commit.
- The Vercel preview was **NOT verified**: the Codex browser timed out with `ERR_TIMED_OUT`; the owner will check it later.
- Vercel connection and preview verification are deferred by the owner. Do not spend more time on deployment checks.

## Latest verification
- `npm install` — passed (`up to date in 4s`).
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run test` — passed (1 file, 1 test).
- `npm run build` — passed; `/` and `/api/health` generated.
- `GET /api/health` — returned `{"ok":true}`.
- Production screenshots captured at 375, 768, 1280, and 1536 px. Both font faces loaded; page background is `rgb(255, 255, 255)`; footer is `rgb(17, 23, 19)`; buttons are 48px high; no horizontal overflow at the four required widths or at 320, 640, 1024, and 1920 px.
- Screenshot files are in ignored `qa/` and are not committed.

## Git and deployment
- GitHub repository: <https://github.com/esohe01/trash-better>.
- Branches `main` and `phase-1-foundation` are pushed and track `origin`.
- Foundation commit: `2d5ce21` (`phase-1: initial project and docs`).
- `phase-1-complete` will point to the final Phase 1 commit. `main` is updated only with the owner's explicit approval.
- Vercel connection and preview verification are deferred. The owner will check the preview later.

## Next approved task
Phase 2 — Design system, app shell, and front door, following `PHASES.md`.

## Known limitations
- The Vercel preview is not verified; owner will check it later.
- The supplied project photos are present but are not used on the Phase 1 sample page.
- Any Phase 2 exit criterion requiring the Vercel preview URL is deferred.
