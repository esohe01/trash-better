# PHASES.md — Build Roadmap

**Version:** 3.0 (app-first; decisions pre-made; measurable exit criteria)
**Active phase:** see `PROJECT_STATUS.md`. Work only on the active phase.

## 0. How to work (read this section every task; read other sections only for the active phase)

1. Read `AGENTS.md`, this section, the **active phase section only**, and `PROJECT_STATUS.md`. Read `STYLE.md` sections relevant to the UI you are touching (do not re-read the whole file each time).
2. Do the tasks listed in the phase. Do not start the next phase.
3. If something is not decided, use the default in §1 and note it in `PROJECT_STATUS.md`. Ask the owner only when a phase section says **STOP AND ASK**.
4. Follow the **Git and deployment rules in `AGENTS.md`**: one branch per phase, a commit and push after every numbered task, tag at phase end. Finish with a report containing: commit hashes and the preview URL; files changed; commands run with real output summary (pass/fail); the visual QA table (UI phases); known limitations; next phase proposed.
5. Update `PROJECT_STATUS.md`. A phase is complete only when every exit criterion is ticked with evidence and the owner says "approved".

## 1. Defaults (decided now; owner may override later)

| Topic | Default |
|---|---|
| Launch area | Lagos State, Nigeria (location field is free text + a state dropdown with all 36 states + FCT; city is free text) |
| Currency | Nigerian Naira (NGN), stored as integer kobo, displayed `₦12,500` |
| Units | `kg`, `tonne`, `piece`, `bag`, `bundle`. No automatic conversion between units |
| Pricing | Seller sets either a fixed asking price **per unit** or marks "Negotiable". Never both |
| Contact (preview) | "Contact on WhatsApp" link (`https://wa.me/<number>?text=…`) using the seller's number. Number is shown only to signed-in users |
| Payments | Out of scope. No escrow, no payment processor, no delivery service. UI states this |
| Accounts | One account can buy and sell. Optional business profile (type: aggregator or recycler) can be added later |
| Verification | None. No "verified" badge anywhere until a verification process exists |
| ORM / validation | Drizzle ORM + Zod |
| Auth | Pick one maintained library at the start of Phase 5 after checking its current docs (candidates: Better Auth, Auth.js). Email + password and Google sign-in |
| Image storage | Pick at start of Phase 6 after checking current free-tier limits (candidates: Vercel Blob, Cloudflare R2). Never store image binaries in Neon |
| Hosting | Vercel (Hobby) + Neon Postgres + GitHub |
| Version control | GitHub repo `trash-better` (owner creates it, empty). Branch per phase, commit + push per task, tag per phase. Vercel connected right after Phase 1 so every push has a live preview |
| Styling | Tailwind CSS (version installed by `create-next-app`) with tokens from `STYLE.md` |
| Icons | `lucide-react` only |
| Tests | Vitest for units, Playwright for end-to-end and screenshots |

## 2. Phase map

**Order of work (decided):** build the app and its shared components first; build the cinematic landing page after the product works (Phase 8). Until then `/` is a simple front door.

| # | Phase | Output you can see |
|---|---|---|
| 1 | Foundation | App runs, builds, tokens loaded |
| 2 | Design system, app shell, front door | Components, public + logged-in headers, simple `/` |
| 3 | Marketplace UI (sample data) | Browse, filter, listing detail pages |
| 4 | Database | Neon connected, schema migrated, seed data |
| 5 | Auth, profiles, Home v1 | Split-screen sign-in/up, profile, logged-in `/home` |
| 6 | Create listings | Sellers publish real listings with photos |
| 7 | Live marketplace + enquiries | Real data in browse; WhatsApp contact; enquiries |
| 8 | Cinematic landing page | Full `/` with motion plan |
| 9 | Messaging and offers | In-app chat and offers |
| 10 | Transactions | Agreed deals and handover status |
| 11 | Aggregator and bulk requests | Inventory, bulk requests |
| 12 | Notifications | In-app notifications |
| 13 | Admin and moderation | Admin area |
| 14 | QA and security | Test report, launch checklist |
| 15 | Production release | Live production URL, rollback tested |

**First shareable preview = after Phase 3** (front door + marketplace with labelled sample data).

---

## Phase 1 — Foundation

**Goal:** a clean Next.js app with the design tokens wired in.

**Tasks**
1. Create a Next.js App Router project with TypeScript, ESLint, Tailwind, `src/` directory, import alias `@/*`.
2. Add `src/styles/tokens.css` with the exact tokens from `STYLE.md` §2 and import it in the global stylesheet. Map the tokens into Tailwind's theme so classes like `bg-forest`, `text-ink`, `rounded-lg` resolve to token values.
3. Load Instrument Serif and Plus Jakarta Sans with `next/font/google`, exposing `--font-display` and `--font-ui`; set body font to `--font-ui`.
4. Folders: `src/app`, `src/components/ui`, `src/components/sections`, `src/lib`, `src/data`, `src/styles`, `public/images`.
5. Add `.gitignore` (including `.env*` except `.env.example`, `qa/`), keep the existing `.env.example`.
6. Add scripts: `dev`, `build`, `lint`, `typecheck` (`tsc --noEmit`), `test` (Vitest, with one trivial passing test), `qa:shots` (Playwright screenshot script that takes the four widths in `STYLE.md` §11 of `/` and writes to `qa/`).
7. Add `GET /api/health` returning `{ "ok": true }`.
8. Replace the default home page with a temporary page that shows the wordmark, a Hero H1 sample and one of each button variant, so fonts and tokens can be seen.
9. Write `README.md` "Run locally" section with the exact commands.
10. **Git setup:** `git init`, set default branch to `main`, make the first commit (`phase-1: initial project and docs`), then create branch `phase-1-foundation`. Commit and push after each of the tasks above.
11. **STOP AND ASK (owner action):** the owner creates an empty GitHub repository and tells you its URL, and confirms git can push from this environment (for example GitHub CLI signed in, or an SSH key). Never ask for tokens in chat. Add the remote and push `main` and the phase branch.
12. **STOP AND ASK (owner action, ~5 minutes):** give the owner these Vercel steps: sign in to Vercel with GitHub → Add New Project → import the repo → framework Next.js (auto-detected) → Deploy. No environment variables are needed yet. Ask for the preview URL once it exists.

**Exit criteria (all must be evidenced)**
- [ ] `npm install`, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` all pass (paste the final line of each).
- [ ] `/api/health` returns the JSON above.
- [ ] Screenshot at 1280px shows body background `#FFFFFF` and both fonts rendered (not fallbacks). Confirm via `getComputedStyle(document.body).fontFamily` and the H1's font-family.
- [ ] No hard-coded hex colours in components (search: `grep -rE "#[0-9A-Fa-f]{6}" src --include=*.tsx` returns nothing).
- [ ] Repo is on GitHub with `main` and `phase-1-foundation`; each task above is its own commit (paste `git log --oneline`).
- [ ] The Vercel preview URL loads the page and `/api/health` returns `{ "ok": true }` (paste the URL).
- [ ] Tag `phase-1-complete` pushed; `main` updated only after the owner says "approved".

---

## Phase 2 — Design system, app shell, front door

**Goal:** all reusable UI plus both header states, and a simple front door at `/`. No cinematic landing page yet.

**Tasks**
1. Build the primitives from `STYLE.md` §5 in `src/components/ui`: `Button`, `Input`, `Select`, `QuantityField`, `Badge`, `Chip`, `Tabs`, `Skeleton`, `Toast`, `MaterialPlaceholder`, `ListingCard`, `CategoryTile`.
2. Build `SiteHeader` with both states from `STYLE.md` §6.4 (public header with mobile sheet menu; app header with search field, avatar menu, and the mobile **bottom tab bar** with the raised centre "Sell" button). Until auth exists (Phase 5), a dev-only query flag `?app=1` switches to the app state so both can be inspected; remove it in Phase 5.
3. Build `SiteFooter` (charcoal `#111713`) per `STYLE.md` §6.2.9.
4. Copy the supplied photos into `public/images/` using the exact filenames in `STYLE.md` §7 (the owner provides the folder; do not generate or download images). Use `MaterialPlaceholder` for the files marked Missing.
5. Build the **front door** at `/` exactly as `STYLE.md` §6.1: header, hero (static, single fade-up), category bento, three-sentence "How it works" row, footer.
6. Entrance and hover motion per `STYLE.md` §8, including reduced-motion handling.
7. Every link/button goes somewhere: "List your materials" → `/sell`, "Browse materials" → `/marketplace`, nav links → their routes. Routes not built yet render a "Coming soon" page in the standard layout, clearly labelled.
8. Page metadata: title "Trash Better — Your waste deserves a better destination", description, Open Graph tags.

**Exit criteria**
- [ ] Visual QA table from `STYLE.md` §11 passes at 375, 768, 1280, 1536 for `/` (public state) and for a Components page at `/dev/components` showing each primitive and its states (this page is excluded from production in Phase 15).
- [ ] App header and bottom tab bar visible and correct in the `?app=1` state at 375 and 1280; bottom bar does not cover content (page has 88px bottom padding).
- [ ] Lighthouse mobile on `/`: Performance ≥ 90, Accessibility ≥ 95 (paste the scores; if it cannot run, say so).
- [ ] Zero console errors; keyboard-only operation of menu, tabs and buttons.
- [ ] No prohibited items from `STYLE.md` §10; no hard-coded hex colours in components.

---

## Phase 3 — Marketplace UI with sample data

**Goal:** browse, filter, and view listings using `src/data/sample-listings.ts` (at least 24 clearly-labelled sample listings across all seven categories, in different Nigerian states, mixed units and prices, some "Negotiable").

**Tasks**
1. `/marketplace` page: page H1, filter bar, results grid, pagination or "Load more" (12 per page).
2. Filters (URL query params so results are shareable): category (multi-select chips), state (select), price type (Fixed / Negotiable), minimum quantity (number + unit), search text (title match), sort (Newest, Quantity high→low, Price low→high). Filters apply on the server using one pure function `filterListings()` with unit tests.
3. Desktop filter layout: left sidebar 280px, results in the remaining columns (3 columns at `xl`, 2 at `lg`). Mobile: filter button opens a bottom sheet with an "Apply" button; selected filters shown as removable chips above the results.
4. `/marketplace/[id]` listing detail page: image gallery (main image 4:3 + thumbnails, swipe on mobile), title, category, quantity and unit, price or Negotiable, location (state + city only), description, seller block (name, seller type, "Sample seller"), WhatsApp contact button (disabled with explanation "Sign in to contact sellers" until Phase 5), safety note linking to the trust section.
5. Loading skeletons, empty state ("No materials match these filters" with a "Clear filters" button), and error state for each page.
6. Add `/about`, `/how-it-works`, `/safety`, `/for-aggregators`, `/for-recyclers` as simple content pages in the standard layout, using copy derived from `PRODUCT_BRIEF.md`.
7. Top of `/marketplace`: a horizontally scrolling row of the seven category chips (168×112, `cat-*` images with `--scrim-tile`) that set the category filter. Real listing cards never use the stock photos; sample cards use `sample-1…4.webp` and carry the "Sample" badge.

**Exit criteria**
- [ ] `filterListings()` unit tests cover: each filter alone, all filters together, no results, sort order. All pass.
- [ ] Changing any filter updates the URL and results; reloading the URL reproduces the same results.
- [ ] Listing detail shows every field listed in task 4.
- [ ] Empty, loading and error states each demonstrated by a screenshot.
- [ ] Visual QA table passes at all four widths for `/marketplace` and `/marketplace/[id]`.
- [ ] Every sample listing is labelled "Sample".

**→ Owner review point: first shareable preview (can be deployed early using the Phase 15 steps if desired).**

---

## Phase 4 — Database

**Goal:** Neon schema and seed.

**Rollback note:** reverting code does not revert the database. Commit each migration separately, keep migrations additive, and ask the owner before any migration that drops or rewrites data. Neon branches can be used to test a migration safely before it touches the main database.

**STOP AND ASK (Vercel):** after the database exists, the owner adds `DATABASE_URL` in Vercel → Project → Settings → Environment Variables for Preview and Production (use a separate Neon branch for Preview). Provide the exact variable names; never ask for the values in chat.

**STOP AND ASK:** if `DATABASE_URL` for a Neon project is not available, ask the owner to create a Neon project and add the connection string to `.env.local`. Never ask the owner to paste the secret into chat.

**Tasks**
1. Install Drizzle ORM, Drizzle Kit and the Neon serverless driver compatible with Vercel (check current Neon docs before choosing the driver).
2. Validate env vars at startup with Zod in `src/lib/env.ts` (server-only).
3. Create the schema in `src/db/schema.ts` and migrations: `users`, `business_profiles`, `material_categories`, `listings`, `listing_images`, `listing_status` enum, `unit` enum, `seller_type` enum. Rules: quantity is `numeric(12,3)` with a `unit`; price is `integer` kobo per unit and nullable; `is_negotiable` boolean; a CHECK constraint ensures exactly one of (price set, negotiable true) — price null iff negotiable; timestamps are `timestamptz`; foreign keys with defined `ON DELETE`; indexes on `(status, category_id, created_at)`, `(state)`, and a trigram or `ILIKE`-friendly index on title.
4. Seed script `npm run db:seed` that inserts the seven categories and the sample listings flagged `is_sample = true`.
5. Replace the sample-data import in Phase 3 pages with a data-access function `getListings(filters)` in `src/lib/listings.ts` that reads from Neon, keeping `filterListings` logic equivalent. Pages still show the "Sample" label for rows where `is_sample` is true.
6. Scripts: `db:generate`, `db:migrate`, `db:seed`.

**Exit criteria**
- [ ] Migration applies to an empty Neon database with no errors (paste output).
- [ ] Seed script is idempotent (running twice does not duplicate rows).
- [ ] CHECK constraint test: inserting a listing with both a price and `is_negotiable = true` fails; Vitest test proves it.
- [ ] `/marketplace` renders from the database and all Phase 3 exit criteria still pass.
- [ ] `DATABASE_URL` does not appear in any client bundle (`grep -r` the `.next/static` output returns nothing).

---

## Phase 5 — Authentication, profiles, Home v1

**Tasks**
1. At the start, check the current docs of the candidate auth libraries for compatibility with the installed Next.js version; pick one; record the choice and reason in `PROJECT_STATUS.md`.
2. Pages: `/sign-up`, `/sign-in`, `/forgot-password`, `/account` (profile edit: full name, phone/WhatsApp number in E.164, state, city, avatar optional).
3. Session handling server-side; middleware protects `/account`, `/sell`, `/dashboard`.
4. Optional business profile: toggle "I represent a business" → business name, type (aggregator / recycler / other), description, state, city.
5. WhatsApp contact button on listing detail becomes active for signed-in users.
6. Forms use the `Input`/`QuantityField` specs, show inline validation, and Zod schemas run on the server.
7. Build `/sign-in` and `/sign-up` exactly as `STYLE.md` §6.3 (split screen with `auth-side.webp` on desktop; single column on mobile). Remove the dev `?app=1` flag; the header and bottom tab bar now follow the real session.
8. Redirect: a signed-in user visiting `/` goes to `/home`; a signed-out user visiting `/home` goes to `/sign-in`.
9. Build `/home` v1 per `STYLE.md` §6.5: greeting, quick actions, "Start here" card, browse-by-material row, and empty states for Your listings and Your activity. Sections 5–7 of §6.5 show only empty states until Phases 6 and 7 provide data.

**Exit criteria**
- [ ] A new user can sign up, sign out, sign in, and edit their profile (Playwright end-to-end test passes).
- [ ] Visiting `/account` or `/sell` while signed out redirects to `/sign-in` (test).
- [ ] A signed-out request for another user's phone number returns no number (test at the data-access layer).
- [ ] Passwords are never logged or returned by any API response (grep + test).
- [ ] Signed-in `/` redirects to `/home` (test); signed-out `/home` redirects to `/sign-in` (test).
- [ ] Visual QA for `/sign-in`, `/sign-up`, `/account`, `/home` at four widths, including the bottom tab bar on mobile.

---

## Phase 6 — Create and manage listings

**Tasks**
1. At the start, choose image storage (see defaults); record in `PROJECT_STATUS.md`.
2. `/sell` multi-step form (mobile first, one step per screen on mobile, single page with sections on desktop): Photos (1–6; camera capture via `<input type="file" accept="image/*" capture="environment">` plus gallery), Material (category, title), Quantity (`QuantityField`), Price (Fixed per unit or Negotiable), Location (state, city), Description (max 1,000 chars), Preview, Publish.
3. Client-side image resize to max 1600px longest side and WebP/JPEG quality 80 before upload; server validation: type JPEG/PNG/WebP, max 5MB each, max 6 images, ownership check.
4. `/dashboard/listings`: list of the user's listings with status (Draft, Active, Paused, Sold) and actions Edit, Pause/Activate, Mark sold, Delete (confirmation dialog).
5. All writes go through server actions or route handlers that check the signed-in user owns the record.
6. The photo step of `/sell` shows `how-sellers.webp` with three tips (good light, fill the frame, show the whole pile). On `/home`, the "Your listings" section shows the user's real listings, and the "Start here" card disappears after the first published listing.

**Exit criteria**
- [ ] A signed-in user publishes a listing with photos from a phone-sized browser; it appears on `/marketplace` (end-to-end test).
- [ ] Attempting to edit or delete another user's listing returns 403 (test).
- [ ] Oversized and wrong-type uploads are rejected with a readable message (test).
- [ ] A listing with both price and negotiable set is rejected on the server (test).
- [ ] Visual QA for `/sell` steps and `/dashboard/listings` at four widths.

---

## Phase 7 — Live marketplace and enquiries

**Tasks**
1. Remove sample-only behaviour from user-created listings; real listings have no "Sample" badge.
2. Seller profile page `/sellers/[id]`: name, seller type, state/city, member since, active listings. No phone number unless signed in.
3. Enquiry: "Send enquiry" form on listing detail (message, preferred quantity + unit). Stores an `enquiries` row (listing, buyer, seller, message, status: New/Seen/Replied/Closed). Seller sees them at `/dashboard/enquiries`.
4. Report listing: "Report" link on listing detail stores a `reports` row (reason, details). No admin UI yet.
5. Add `enquiries` and `reports` migrations.
6. On `/home`, fill "Your activity" with real enquiries and "New near you" with the latest active listings in the user's state (`STYLE.md` §6.5).

**Exit criteria**
- [ ] Buyer sends an enquiry; seller sees it; seller changes status (end-to-end test).
- [ ] Users cannot read enquiries they are not party to (test).
- [ ] Report submission works for signed-in users and is rate-limited to 5 per hour per user (test).
- [ ] Visual QA of new pages at four widths.

---

## Phase 8 — Cinematic landing page

**Goal:** replace the front door with the full landing page from `STYLE.md` §6.2, with the motion plan in §6.6. By now the product exists, so every scene shows real UI.

**Tasks**
1. Build the sections in order per `STYLE.md` §6.2.2–6.2.9: Hero (with the word-cycle from Scene A), Material strip, How it works (tabs), Sample marketplace preview (the real `ListingCard`, labelled "Sample"), Aggregation band (Scene D diagram), Trust and safety, Final CTA, Footer.
2. Add the "From pile to listing" pinned scroll section (Scene B) between How it works and the sample preview, using the real `ListingCard` component.
3. Implement scenes C, E and F and the entrance sequence per `STYLE.md` §6.6 and §8.
4. Mobile: no pinned scenes; stacked sequence with fade-up reveals.
5. Aggregator and recycler panels use `MaterialPlaceholder` until the owner supplies `how-aggregators.webp` and `how-recyclers.webp`.
6. Landing remains for logged-out visitors only; signed-in users still redirect to `/home`.

**Exit criteria**
- [ ] Sections appear in the order of `STYLE.md` §6.2 at 1280px and 375px.
- [ ] Visual QA table (`STYLE.md` §11) passes at all four widths, including mid-scroll screenshots of Scene B at 0%, 50% and 100% progress (1280px).
- [ ] Reduced-motion run (Playwright `emulateMedia({ reducedMotion: 'reduce' })`): all content visible, no movement. Screenshot attached.
- [ ] Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 95; landing JavaScript ≤ 90KB gzipped (paste the build output line and the audit scores).
- [ ] Performance panel at 4× CPU throttle: no long task over 120ms during scenes A–D; average ≥ 45fps in Scene B (record numbers).
- [ ] Total page transfer on mobile ≤ 900KB excluding fonts.
- [ ] Zero console errors; keyboard-only operation works; no prohibited items from `STYLE.md` §6.6 or §10.

---

## Phase 9 — Messaging and offers

**Tasks**
1. Tables: `conversations`, `conversation_participants`, `messages`, `offers` (listing, buyer, seller, quantity, unit, price per unit in kobo, status: Pending/Accepted/Rejected/Countered/Withdrawn/Expired, parent_offer_id).
2. UI: `/dashboard/messages` list + thread view; offer card inside the thread with Accept / Reject / Counter buttons; Withdraw for the sender of a pending offer.
3. Polling every 10s for new messages while a thread is open (no websockets in this phase).
4. State transitions enforced in one server function `transitionOffer()` with unit tests for every allowed and disallowed transition.

**Exit criteria**
- [ ] Only participants can read or post (test).
- [ ] Every disallowed offer transition throws and returns 409 (unit tests list them).
- [ ] Two simultaneous accepts on the same offer: only one succeeds (test using a transaction/row lock).
- [ ] Visual QA at four widths; mobile thread input stays above the on-screen keyboard (verify with Playwright mobile emulation).

---

## Phase 10 — Transactions and handover

**STOP AND ASK:** the cancellation and dispute rules. Present these options to the owner: (a) either party may cancel before handover, no penalty; (b) cancellation needs the other party's agreement. Wait for the answer.

**Tasks**
1. When an offer is accepted, create a `transactions` row copying agreed quantity, unit, price, parties.
2. Handover fields: method (seller delivers / buyer collects / third-party), date, place (free text), notes.
3. Statuses: Agreed → Handover scheduled → Handed over → Completed (both parties confirm) or Cancelled.
4. UI: transaction detail page with a status timeline and the next available action for the signed-in party.
5. The UI states clearly: "Payment happens between you and the other party. Trash Better does not process payments."

**Exit criteria**
- [ ] Transaction cannot be created from a non-accepted offer (test).
- [ ] Completion needs both confirmations (test).
- [ ] Both parties see the same status at all times (end-to-end test).
- [ ] Visual QA at four widths.

---

## Phase 11 — Aggregator inventory and bulk requests

**Tasks**
1. `inventory_lots` and `inventory_adjustments` tables (adjustment rows are append-only; lot quantity is the sum).
2. Aggregator dashboard: stock by category/unit, "Add stock from transaction", "Adjust stock" with required reason.
3. Bulk resale listing created from inventory (reduces available stock when sold).
4. `bulk_requests` (business, category, quantity, unit, state, price guidance or negotiable, deadline) and `bulk_request_responses`.
5. Public `/requests` page listing open bulk requests; recyclers post, aggregators and sellers respond.

**Exit criteria**
- [ ] Inventory totals equal the sum of adjustments (test).
- [ ] Stock cannot go negative (test).
- [ ] Only business members can post bulk requests (test).
- [ ] Visual QA at four widths.

---

## Phase 12 — Notifications

**Tasks**
1. `notifications` table; create rows from real events only (new enquiry, new message, offer changes, transaction changes, listing paused/removed).
2. Bell icon in header with unread count; `/dashboard/notifications` list with mark-as-read and "mark all read".
3. Email notifications are out of scope unless the owner asks.

**Exit criteria**
- [ ] Each event type creates exactly one notification for the correct recipient (tests).
- [ ] A user cannot read or mark another user's notifications (test).
- [ ] Visual QA at four widths.

---

## Phase 13 — Admin and moderation

**Tasks**
1. Admin role stored in the database; all `/admin` routes and actions check it server-side.
2. Pages: users, listings (hide/restore), reports queue (resolve with note), categories (add/rename/disable).
3. `audit_log` table: actor, action, target, timestamp, details. Every admin write creates a row.

**Exit criteria**
- [ ] Non-admin requests to `/admin` and admin actions return 403 (tests).
- [ ] Every admin write produces an audit row (tests).
- [ ] Visual QA at four widths (tables must scroll horizontally inside their own container on mobile, not the page).

---

## Phase 14 — QA, security, launch readiness

**Tasks**
1. Playwright end-to-end tests for: sign up → publish listing → buyer enquiry → offer → accept → transaction completion.
2. Security review checklist with pass/fail: server-side authorization on every route, input validation on every write, rate limits on sign-in, sign-up, enquiry and report, secure cookies, file upload restrictions, no secrets in client bundles, dependency audit (`npm audit`).
3. Accessibility: automated `axe` check on the ten most important pages, zero serious/critical violations.
4. Performance: Lighthouse mobile on `/`, `/marketplace`, a listing page: Performance ≥ 85.
5. Legal pages: Terms, Privacy (placeholders marked "Owner to review with a lawyer").
6. Produce `LAUNCH_CHECKLIST.md`.

**Exit criteria**
- [ ] All end-to-end tests pass.
- [ ] Security checklist has no failing row.
- [ ] `axe` shows no serious/critical issues; Lighthouse scores recorded.
- [ ] Owner approves launch.

---

## Phase 15 — Production release

**Goal:** promote the already-live preview setup to a hardened production release. (Vercel and GitHub are connected since Phase 1, so previews exist throughout the build.)

**STOP AND ASK:** the owner decides the production domain (or keeps the `.vercel.app` address), and adds production environment variables in Vercel. Provide the exact list of variable names; never ask for values in chat.

**Tasks**
1. Create a production Neon branch/database, run migrations against it, and verify with a read-only query.
2. Confirm production environment variables are set for Production only and differ from Preview where needed (database, auth secrets, image storage keys).
3. Remove or block dev-only routes (`/dev/components`) in production.
4. Merge the final phase branch into `main` only after owner approval; Vercel builds `main` as Production. Tag the release `v0.1.0`.
5. Verify on the production URL: `/`, `/marketplace`, sign-up, publish a listing with an image, enquiry, offer.
6. Write `DEPLOYMENT_NOTES.md` with rollback steps: (a) in Vercel → Deployments → previous deployment → "Promote to Production" (instant, no code change); (b) `git revert <hash>` for a bad commit, then push; (c) return to a known-good state by deploying tag `phase-<n>-complete`; (d) database: restore from a Neon branch / point-in-time restore, noting the data-loss implications.

**Exit criteria**
- [ ] Production URL passes the Phase 14 end-to-end tests.
- [ ] No secrets in client bundles or repository history.
- [ ] Rollback via "Promote previous deployment" tested once and recorded.
- [ ] Owner confirms the live site.
