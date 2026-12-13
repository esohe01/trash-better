# PROJECT_STATUS.md

**Project:** Trash Better  
**Current phase:** Phase 1 — Foundation  
**Overall status:** Foundation built and verified; GitHub branches are pushed; awaiting the owner’s Vercel setup at Phase 1 STOP AND ASK #12.  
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
- No Vercel project or shareable Vercel preview yet; owner setup is the remaining Phase 1 STOP AND ASK.
- Phase completion tag and main promotion are not done; main is not to be updated without owner approval.

## Next owner action
In Vercel: sign in with GitHub → **Add New Project** → import `esohe01/trash-better` → leave framework as **Next.js** (auto-detected) → **Deploy**. No environment variables are needed yet. Send the preview URL once it exists.

## Known limitations
- The home page is the temporary Phase 1 typography and token sample. Phase 2 design system and front door remain out of scope.
- The supplied project photos are present but are not used on the Phase 1 sample page.
- The shareable preview, final Phase 1 exit criteria, and phase tag await the Vercel owner action above.
