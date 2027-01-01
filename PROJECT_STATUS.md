# PROJECT_STATUS.md

**Project:** Trash Better  
**Current phase:** Phase 5 — Authentication, profiles, Home v1
**Overall status:** Phase 4 is merged into `main` at `bc80bd0` and tagged `phase-4-complete`. Phase 5 Task 1 is recorded; Tasks 2–9 are in progress on `phase-5-auth-profiles`.
**Last updated:** 2026-12-28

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
- Landing V3 Step 9: Playwright visual QA passed at 1440, 1024, 768 and 375px. No horizontal overflow, network failures or console errors; all six phones show their frame details, three calculator examples match the supplied prices, source links and owner placeholders are visible. Adjusted the mobile hero payout card position after screenshot review so it no longer sits under the white estimate card. Screenshots are in ignored `qa/`.
- Owner approved the merge on 2026-12-17. Merge commit `ebbf28e` is on `main`; Vercel marked it Ready in Production. The latest production domain is shown in the Vercel project deployments.
- Landing V3 Step 8: added the four supplied earnings and payment questions first in the FAQ, with calculator/price-guide links and visible owner wording placeholder; retained the existing FAQ questions and owner placeholders.
- Landing V3 Step 7: added responsive news-reported price guide with linked sources and dashed, visible owner-confirmation placeholders for materials without supplied prices.
- Landing V3 Step 6: added collector earnings copy with Nairametrics source, a sourced material selector and keyboard-operable weight slider, an estimate calculator with reduced-motion-aware 150 ms count-up, and a clear non-guarantee disclaimer.
- Next.js App Router project with `src/app`, `src/components/ui`, `src/components/sections`, `src/lib`, `src/data`, `src/styles`, and `public/images`.
- Design tokens mapped into Tailwind theme colors and radii; body uses Plus Jakarta Sans and the display sample uses Instrument Serif.
- Phase 2 Task 1 complete: reusable UI primitives and the `/dev/components` showcase are implemented; Lucide is the single icon set.
- Phase 2 Task 2 complete: public header with an Escape-closeable mobile sheet, plus `?app=1` search/avatar header and mobile app bottom tabs.
- Phase 2 Task 3 complete: responsive charcoal `SiteFooter` added and shown on the component showcase.
- Phase 2 Task 4 complete: audited all 14 supplied `.webp` assets in `public/images/`; no copy or download was needed. The missing `cat-scrap-metal.webp` category renders `MaterialPlaceholder`; missing how-it-works photos remain assigned to that component when their panels are built.
- Phase 2 Task 5 complete: the home page is now a static photo-led hero, asymmetric category bento, three-role explanation row, and footer.
- Phase 2 Task 6 complete: 150ms button/link feedback, 200ms card lift and tab change, 400ms image hover, 250ms mobile-sheet entry, and a 600ms staggered hero entrance; reduced-motion mode removes transforms, transitions, and skeleton shimmer.
- Phase 2 Task 7 complete: all unfinished public and app destinations render labeled Coming soon pages; app navigation preserves `?app=1`; the showcase controls respond to clicks and keyboard input.
- Phase 2 Task 8 complete: page title and description are set with Open Graph tags; the home page heading follows the specified size, italic phrase, and accent underline. Static UI components are separated from interactive components to limit home-page client code.
- `GET /api/health` returns `{ "ok": true }`.
- Scripts: `dev`, `build`, `lint`, `typecheck`, `test`, and `qa:shots`.
- Phase 1 assets copied to `public/images/`; `.env.example` documents that no variables are needed yet; `.gitignore` excludes env files except `.env.example` and `qa/`.
- No database or production integrations yet.

## Phase 1 completion
- Local `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- `main` and `phase-1-foundation` are pushed to GitHub; tag `phase-1-complete` is created and pushed.
- The Vercel preview was **NOT verified**: the Codex browser timed out with `ERR_TIMED_OUT`; the owner will check it later.
- Vercel connection and preview verification are deferred by the owner. Do not spend more time on deployment checks.

## Latest verification
- Landing V4 simplification: Steps 1–5 are committed and pushed on `phase-2-design-system` (`f4a4346`, `aed0b04`, `7a84b38`, `d31f121`, `8501294`). Step 6 Playwright captures are in ignored `qa/` at 1440, 1024, 768, and 375px; all widths have no horizontal overflow, broken images, console errors, or failed requests. The price strip has three cards, no table, and is 405px high at 1440px; the scrolled header background is solid mint. Fonts load. The 390px phone frame measures 3.98px bezel, scales to 3.28px/2.45px/2px at 320/240/180px, and keeps 2px side buttons with rounded 14%/6.5% outer corners.
- Landing V4 QA exceptions: the hero is not pixel-identical after the required shared PhoneFrame update (1440px viewport comparison differs by 11.3%); Nairametrics source text remains in the protected hero, so the “sources only in footer” check fails. The attached frame screenshot has no alpha channel and includes a checkerboard, so “frame image is not transparent”; the CSS fallback was used.
- Landing V4 QA found and corrected the remaining “published estimates” eyebrow and reduced desktop price-strip padding to keep it under 420px. QA screenshots use the already installed local Chromium 1254.
- Landing V3 step 5: updated the numbers strip headline and added the sourced Lagos earnings line; changed the required benefit-led section headings and spacing; removed unsupported sample prices/quantities and the extra floating listing chip. Checks pass.
- Landing V3 step 4: replaced the hero and all “How it works” phone mockups with `PhoneFrame`; removed duplicated islands/status bars, and linked the displayed sample prices to Nairametrics. Playwright checks at 320, 240, and 180px phone widths confirm the time/icons stay clear of the island; screenshots are in ignored `qa/`. `npx playwright install chromium` stalled, so the check used the existing local Chromium 1254. Lint, typecheck, and build pass.
- Landing V3 step 3: added the reusable `PhoneFrame` component with tone support, responsive status bar icons, dynamic island, clipped content slot, home indicator, metal edge, and side buttons. Checks pass.
- Landing V3 step 2: the `~42M` stat is now a white 24px-radius card at all breakpoints with no avatar circles; replaced the excess source card with a floating, clearly Sample-tagged `₦6,250` example and a Nairametrics source link. Checks pass.
- Landing V3 step 1: removed the supporting hero paragraph and its lime pill, changed the chip and primary CTA to the money-first copy, added the short note below the buttons, and updated hero float travel/timing with reduced travel below 768px. `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- Landing V2 addendum step 1: hero content now floats only after its 1.4-second entrance and pauses outside the viewport; bottle frames remain still; the H1 allows 900px and balances; the white estimate card is lifted 56px from the hero edge. Lint, typecheck, and build pass; commit `5eec934` is pushed.
- Landing V2 addendum step 2: the homepage category bento, heading, link, and unused styles are removed. Lint, typecheck, and build pass; commit `e7c90f7` is pushed.
- Landing V2 addendum step 3: a sourced three-column estimates band replaces the single-stat strip; the animated counter supports decimal estimates. Lint, typecheck, and build pass; commit `e43a9c4` is pushed.
- Landing V2 addendum step 4: the audience tabs now control four step cards with matching phone previews; unsupported features are marked Coming soon. Lint, typecheck, and build pass; commit `065c875` is pushed.
- Landing V2 addendum step 5: the marketplace preview uses six clearly labelled Sample listing cards, filter chips, callouts, and a browse link. Lint, typecheck, and build pass; commit `ea46090` is pushed.
- Landing V2 addendum step 6: three audience cards use supplied seller photography and MaterialPlaceholder for aggregator/recycler photography, with responsive card layout. Lint, typecheck, and build pass; commit `ff4b523` is pushed.
- Landing V2 addendum step 7: aggregation copy and the animated seller-to-aggregator-to-recycler diagram replace the basic flow row. Lint, typecheck, and build pass; commit `12a7d14` is pushed.
- Landing V2 addendum step 8: sign-in benefits, Coming soon labels for unavailable account features, a sample dashboard preview, and account route are added. Lint, typecheck, and build pass; commit `b836beb` is pushed.
- Landing V2 addendum step 9: safety guidance is paired with an accessible FAQ accordion; both owner-confirmation placeholders remain visible in their answers. Lint, typecheck, and build pass; commit `e2709d1` is pushed.
- Landing V2 addendum step 10: two oppositely scrolling, linked material rows use supplied photos or icon circles for missing photos. Lint, typecheck, and build pass; the build needed network access for the existing Google Font imports; commit `d845420` is pushed.
- Landing V2 addendum step 11: final CTA includes sample decorative imagery and the mobile helper bar follows hero/CTA/footer visibility. Lint, typecheck, and build pass; commit `721c59b` is pushed.
- Landing V2 addendum step 12: FAQ owner placeholders are open by default. Playwright full-page screenshots are saved in ignored `qa/landing-v2-{375,768,1024,1440}.png`; captures scroll through lazy content first. At 320, 375, 768, 1024, 1440, and 1920px there is no horizontal overflow, no broken images, and no browser console or failed-network requests. Fonts, marketing section colors, 44px visible hit areas, final estimate labels, keyboard audience tabs and FAQ, step-following phone, Coming soon labels, marquee pause behavior, mobile helper visibility, and reduced-motion rendering pass. Direct external source pages could not be opened from this environment, so destination availability is unverified; Lighthouse could not run because the CLI is not installed. Lint, typecheck, and build pass.
- Phase 2 Task 1: lint, typecheck, and build pass. Playwright screenshots of `/dev/components` at 375, 768, 1280, and 1536px show no horizontal overflow or image failures; keyboard arrow navigation changes tabs. A prefetch request to `/marketplace` currently returns 404 and will be resolved in Task 7 by adding the Coming soon route.
- Phase 2 Task 2: lint, typecheck, and build pass. Screenshots at all four widths plus app state at 375/1280 show the mobile bottom bar only below 1024px; the mobile app main content has 88px clearance. Mobile and avatar menus open, close with Escape, and return focus to their trigger.
- Phase 2 Task 3: lint, typecheck, and build pass. Playwright screenshots at 375, 768, 1280, and 1536px show the footer at all sizes with `rgb(17, 23, 19)` background and no horizontal overflow.
- Phase 2 Task 4: all 14 supplied image files match the filenames in STYLE §7. Missing files: `cat-scrap-metal.webp`, `how-aggregators.webp`, and `how-recyclers.webp`.
- Phase 2 Task 5: lint, typecheck, and build pass. Screenshots at 375, 768, 1280, and 1536px show the hero image at 4:3 and no overflow; widths 320, 640, 1024, and 1920px also have no horizontal overflow. Three visual fixes were captured and retested: clipped decorative glow spill, full-width mobile CTAs, and wrapped missing-image caption. The unfinished-route prefetches were fixed in Task 7.
- Phase 2 Task 6: lint, typecheck, and build pass. Playwright screenshots at all four target widths were taken after the hero sequence completed. Reduced-motion checks show a 0s hero animation, no transform, and no skeleton animation; tab-panel and hover motion are enabled in normal mode.
- Phase 2 Task 7: lint, typecheck, and build pass. All 13 unfinished routes return the Coming soon page with status 200 and no console errors. Home and component-page screenshots at all four target widths show no horizontal overflow, broken images, undersized tap targets, or console errors. Menu/tab/chip/button actions and the public/app route links were exercised.
- Phase 2 Task 8: lint, typecheck, and build pass. Browser checks confirm the exact title, description, and Open Graph values. Final Playwright screenshots pass the §11 layout checks at 375/768/1280/1536px; app state passes at 375/1280px. Lighthouse mobile: Performance 68/100 (target 90), Accessibility 100/100 (target 95). Lighthouse warned the test device CPU was slower than expected; the Performance target is not met.
- Playwright used the already-installed Chromium 1254. `npx playwright install chromium` could not finish fetching revision 1259, so the existing browser was used for screenshots.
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
- `phase-1-complete` points to the final Phase 1 commit. `main` was updated with the owner's explicit approval.
- On 2026-12-16, Vercel marked commit `f34385c` Ready, Current, and Production on `main`, with `trash-better.vercel.app` assigned. Chrome still timed out when opening the site in this environment.

## Next approved task
Wait for owner review before further phase work. Phase 3 has not started.

## Owner to confirm later
- Prices for aluminium cans, glass, plastic containers, and tin cans.

## Known limitations
- The Vercel preview is not verified; owner will check it later.
- The supplied project photos are present but are not used on the Phase 1 sample page.
- Any Phase 2 exit criterion requiring the Vercel preview URL is deferred.

## Phase 2 exit audit — 2026-12-20

- Local production build and Playwright checks passed at 375, 768, 1280 and 1536px for `/` and `/dev/components`. Screenshots are in ignored `qa/audit-phase2-*`. Both fonts loaded, the footer is `#111713`, and no horizontal overflow, broken images or console errors were observed. All visible buttons measured at least 44px tall after the fixes.
- The app header is present at 375 and 1280px. At 375px the five-item bottom bar has a raised Sell button and 88px content/footer clearance. At 1280px the mobile bar is hidden as specified by the responsive layout.
- Keyboard checks passed for opening and closing the menu, returning focus, changing tabs with arrow keys, and opening an FAQ with Enter. Local destination routes returned 200 and unbuilt routes show Coming soon. External source availability was not verified. Title, description and Open Graph metadata are present.
- Lighthouse mobile on the local production server scored **59 performance** and **100 accessibility**. Performance remains below the required 90. Lighthouse reported a slow test CPU, 15,050ms total blocking time and 1.7s LCP. The report is in `qa/lighthouse-phase2-final.json`. Scores can vary with the device.
- The public homepage uses the approved HOMEPAGE_V2 marketing overrides for the mint background, sans headline, centered headings and pill buttons. These differ from literal STYLE.md §3/§10 rules; the app and component styles remain governed by STYLE.md.
- Visual fixes included mobile header overflow and footer clearance, low-contrast homepage text, undersized component tabs, and overlapping category tile labels. The last tile fix was verified in `qa/audit-phase2-tiles-375.png`.
- Fixes were committed and pushed as `31c4115`, `3ea7c54`, `bc92fe4`, `9ed78da`, `3da7439`, `dda23d8`, `4673bd3` and `41e2475`. Lint, typecheck and build passed before each commit.
- Phase 2 was accepted by the owner. The performance threshold remains below target as recorded above. Phase 2 is merged and tagged.

## Phase 2 owner acceptance

- The owner approved Phase 2 on 2026-12-20. The local audit and its Lighthouse performance shortfall remain documented above.
- Phase 3 marketplace UI is approved to begin after the Phase 2 merge and tag.

## Phase 3 progress

- Phase 2 was merged into `main` with merge commit `c0e2319`; tag `phase-2-complete` points to final Phase 2 commit `583f209`. `phase-3-marketplace-ui` was created from `main` and pushed.
- Task 1 implemented: added 28 clearly labelled sample listings covering all seven categories and a 12-per-page `/marketplace` results page. `npm run lint`, `npm run typecheck` and `npm run build` pass. The required `PRODUCT_BRIEF.md` is absent from the repository, so task 6 content must use approved copy already present in repository guidance.
- Task 2 implemented: pure URL-backed `filterListings()` and Vitest coverage for each filter, combined criteria, no matches and sort orders. The Vitest alias was configured to resolve the existing `@/` imports. All 9 unit tests pass.
- Task 3 implemented: filters use a 280px desktop sidebar and a mobile bottom sheet; active filters are removable above results. Lint, typecheck, all 9 unit tests and build pass.
- Task 4 implemented: `/marketplace/[id]` shows the sampled listing fields, swipeable sample gallery (or `MaterialPlaceholder` for scrap metal), Sample seller and disabled contact action. Wrapped the shared pathname-aware header in Suspense so the detail route builds. Lint, typecheck, all 9 unit tests and build pass.
- Task 5 implemented: marketplace empty, listing-not-found empty, route-specific loading skeletons and a shared retryable marketplace error state are implemented. Lint, typecheck, all 9 unit tests and build pass.
- Task 6 implemented: `/about`, `/how-it-works`, `/safety`, `/for-aggregators` and `/for-recyclers` use the standard app layout and approved marketplace rules. Missing aggregator and recycler images use `MaterialPlaceholder`. `PRODUCT_BRIEF.md` is absent, so no text from it was used. Lint, typecheck, all 9 unit tests and build pass.
- Task 7 implemented: added a seven-category horizontal strip with `cat-*` photos, a scrap-metal placeholder, and pagination that preserves active URL filters. Lint, typecheck, all 9 unit tests and build pass.
- Final browser QA found and fixed a mobile detail gallery width collapse and mismatched sample imagery. Listings without a matching sample photo show `MaterialPlaceholder`; gallery reference images are labelled. Lint, typecheck, all 9 unit tests and build pass after the fix.
- The detail contact action explicitly names WhatsApp and remains disabled with “Sign in to contact sellers.” The seller block displays the sample seller label once.
- Browser flow checks passed for applying and reloading combined filters, removing a filter, all 28 Sample badges, and a missing-image detail. Page headings now follow the app type sizes and the error panel uses the specified danger border.

## Phase 3 exit review — 2026-12-22

- Phase 3 tasks 1–7 are implemented on `phase-3-marketplace-ui`; all changes and this review are pushed. Phase 3 is not merged or tagged and is awaiting owner approval.
- Production browser checks passed at 375, 768, 1280 and 1536px for `/marketplace` and `/marketplace/sample-01`: HTTP 200, no horizontal overflow, zero console errors, zero failed requests, zero broken images, and no buttons below 44px high. Instrument Serif and Plus Jakarta Sans loaded; footer background computed to `rgb(17, 23, 19)`. Listing gallery and card images measured 4:3. Marketplace grid was 1 column at 375px, 2 at 768px, and 3 at 1280/1536px.
- All 28 sample listings have visible Sample badges and Sample seller labels. Seven categories are represented. Combined URL filters survived reload; removing a filter updated the URL. Unit tests cover each filter, combined criteria, no matches and sorting.
- Detail page shows sample listing fields, seller label, gallery, safety guidance and disabled WhatsApp contact text. Scrap metal and missing aggregator/recycler imagery use `MaterialPlaceholder`.
- Playwright screenshots are saved in ignored `qa/`: full-page marketplace and detail screenshots at 375, 768, 1280 and 1536px; a real empty-results screenshot at 375px; isolated component renders of the actual loading and error UI at 375px. The loading and error captures verify appearance only; live network-driven loading/error and retry flows were not exercised end to end.
- Exit review: marketplace route and responsive layout — **pass**; detail route and fields — **pass**; seven categories and 28 labelled sample listings — **pass**; URL-backed pure filters and unit tests — **pass**; disabled contact action — **pass**; MaterialPlaceholder use for missing imagery — **pass**; required routes and responsive screenshots — **pass**; loading/error visual states — **pass** (isolated component renders); live loading/error/retry behavior — **not tested**; lint, typecheck, tests and production build — **pass**.
- `PRODUCT_BRIEF.md` was not present in the repository. Task 6 uses only approved repository guidance and existing FAQ content. The landing page was not changed.
- Phase 3 commits: `f54e9aa`, `5433aac`, `2c7e1ca`, `438a5c5`, `7cb3796`, `bd13746` (follow-up stylesheet correction for Task 5), `6aebb58`, `11af941`, `cecdeab`, `885ce07`, `74107f6`. Each was pushed; lint, typecheck and build passed before commits (the 9 unit tests also passed after test setup was added). No Vercel deployment was verified.
- Image swap review: the scrap-metal category tile and the other sample scrap listings (`Sorted copper offcuts`, `Clean metal offcuts`, and `Mixed recyclable metal`), plus the `/dev/components` scrap examples, still show `MaterialPlaceholder`. They were left unchanged because only `Mixed scrap metal` was named for a photo replacement. `Washed PET bottle flakes` now uses a photo of whole bottles; its title does not match the photo and was left unchanged as instructed.
- Image swap screenshots are saved in ignored `qa/`: `image-swap-marketplace-375.png`, `image-swap-marketplace-1280.png`, and `image-swap-detail-glass-375.png`, `image-swap-detail-scrap-metal-375.png`, `image-swap-detail-pet-375.png`. Playwright confirmed all five routes returned HTTP 200, all new image files decoded, exact requested alt text and centered crop positions were present (PET at `50% 40%`), both self-hosted font faces loaded, and no console errors occurred. Marketplace screenshots show all three changed cards at both widths; detail screenshots show each changed image. Visual inspection confirmed the cage and bottles remain visible in the PET crop.
- Reusable glass bottles image: the available attachment was a 736×981 PNG clipboard file, so it was encoded as lossless WebP; decoded pixels match the attachment exactly. The listing card and detail gallery use alt text `Glass jars and bottles in clear plastic boxes` and `object-position: center 65%`. Screenshots are saved in ignored `qa/image-swap-glass-reusable-marketplace-375.png`, `qa/image-swap-glass-reusable-marketplace-1280.png`, and `qa/image-swap-glass-reusable-detail-375.png`. Playwright confirmed HTTP 200, decoded image dimensions, requested crop and alt text, and no console errors. Visual inspection confirmed both boxes and the bottles are visible in the crop.

## Phase 4 progress

- Phase 4 branch `phase-4-database` was created from pushed `main` and pushed to GitHub. `DATABASE_URL` is set in the ignored local env file; its value is never printed.
- Task 1: installed `drizzle-orm` 0.45.4, `drizzle-kit` 0.31.11, and `@neondatabase/serverless` 1.2.2. Based on current official Neon and Drizzle guidance, the application will use Drizzle's Neon HTTP driver for Vercel serverless requests. `TECHNICAL_ARCHITECTURE.md` and `DATABASE_DESIGN.md` are absent from this checkout; task implementation follows the explicit Phase 4 schema rules in `PHASES.md`.
- Task 2: added server-only Zod validation for a non-empty PostgreSQL `DATABASE_URL`. Validation errors use a generic message and never include the provided value.
- Task 3: defined the users, business profiles, categories, listings, and listing images schema. Includes timezone-aware timestamps, explicit delete behavior, requested enums, quantity/price checks, the fixed-versus-negotiable invariant, required indexes, and the `pg_trgm` title index. Generated and pushed `drizzle/0000_initial_schema.sql`; the read-only Neon preflight found zero public tables, the migration applied successfully, and a follow-up query confirmed all five expected public tables.
- Task 4: added an idempotent `db:seed` script using deterministic IDs, a clearly labelled sample seller, all seven categories, and all 28 sample listings from `src/data/sample-listings.ts`. Ran it twice successfully. Aggregate Neon verification after the second run found 7 categories, 28 sample listings, 1 sample seller, and 0 non-sample listings, so the second run did not duplicate rows.
- Task 5 implementation: added server-only `getListings(filters)` and `getListingById()` data access using Drizzle/Neon HTTP, moved marketplace and listing-detail reads off the in-memory sample listing array, preserved the pure URL filter logic, and made the Sample badge conditional on `is_sample`. The seed now also stores sample photo paths and alt text in `listing_images`.
- Task 5 verification: lint, typecheck, the 9 existing Vitest tests, and production build pass. A safe local Neon read check and the updated seed both failed with a network/connectivity error, so database-backed page rendering and the added image rows could not be verified from this environment.
- Task 5 was committed and pushed as `6f3dcfb` (`phase-4: read marketplace listings from database`).
- Task 6 implementation: added `db:generate` and `db:migrate` package scripts for Drizzle Kit. `db:seed` was added in task 4.
- Added an opt-in Neon/Vitest integration test for the fixed-price plus negotiable CHECK constraint. The standard test run skips this one integration test unless `RUN_DATABASE_INTEGRATION=true`; it could not be executed here because Neon is unreachable.

## Phase 5 progress

- `phase-4-complete` points to Phase 4 merge commit `bc80bd0` and is pushed. Branch `phase-5-auth-profiles` was created from `main` and pushed.
- Task 1: reviewed the current official Better Auth and Auth.js docs against Next.js 16.5.1 and the existing Drizzle/Neon HTTP setup. Chose Better Auth: its current docs explicitly support Next.js 16, its Drizzle adapter accepts PostgreSQL, and its built-in email/password flow covers the Phase 5 requirements. Neon documents Drizzle support with `@neondatabase/serverless` for serverless runtimes. Auth.js supports a Drizzle adapter too, but its Credentials provider does not persist users by default and would require custom password storage, rate limiting, and reset logic.
- Owner approved Better Auth, Resend for password-reset email, and email/password only; Google sign-in is out of scope for this phase.
- Owner confirmed all four auth and email variables are non-empty in local `.env.local` and Vercel Production and Preview; values are not recorded here. Preview deployments derive the auth base URL from Vercel's deployment URL; `BETTER_AUTH_URL` is used locally and in Production.
- Resend password-reset email sending is enabled. Resend's free-plan sending is limited to the owner's own email until a sending domain is verified. Sending to other people requires a verified domain.
- Phase 5 additive migration `0001_better_auth_tables` adds Better Auth session/account/verification tables and `users.email_verified`. Its application to Neon could not be verified because the read-only schema check failed in this environment. Apply pending migrations with `npm run db:migrate` from the project root after pulling the branch and confirming `.env.local` has the configured `DATABASE_URL`. The migration is additive and preserves existing users/listings.
- Phase 5 Task 2 implementation: Better Auth email/password endpoints, sign-in, sign-up, forgot/reset password, and account profile editing are in place. Resend handles reset email using `RESEND_API_KEY` and `EMAIL_FROM`; reset responses do not reveal whether an email has an account. End-to-end email/password runtime remains unverified pending Neon access.
- Phase 5 Task 3: `/account`, `/sell`, and `/dashboard` are protected with Better Auth server-side session checks; `proxy.ts` redirects requests without a session cookie, with server checks retained on the pages. Playwright confirmed all four signed-out routes `/account`, `/sell`, `/dashboard`, and `/home` finish at `/sign-in` with the correct `next` destination.
- Phase 5 Task 4: account editing now includes an optional “I represent a business” profile, with business name, type (aggregator/recycler/other), description, state, and city. The existing one-per-user business profile is upserted or removed with server-side validation. Runtime save/read still awaits Neon migration `0001`.
- Phase 5 Task 5: listing detail now reads a seller phone only after a server-verified session, and offers a WhatsApp link only when a signed-in visitor has a seller number. A Vitest access-gate test confirms signed-out calls return no number and do not query the data source. Sample listings without real seller numbers remain uncontactable.
- Phase 5 Task 6: profile, signup, sign-in, reset-request, and reset-password inputs use shared Zod validation on server routes/auth hooks and show inline field errors. Passwords are not logged or included in validation responses; a Vitest route test verifies this. `Input` is used for identity/profile fields; `QuantityField` is not applicable to these auth/profile forms.
- Phase 5 Task 7: `/sign-in` and `/sign-up` use the desktop split layout with `auth-side.webp`, page-H1 typography, and a single column with the 4px accent line below 1024px. On phones, the sign-up submit pins only while the virtual keyboard is closed. Per owner direction, the Google button is omitted. The `?app=1` switch is removed; the server session selects the public or app header, with mobile bottom tabs and sign-out. Playwright screenshots at 375, 768, 1280, and 1536 showed zero overflow, console errors, or failed requests; the 768px layout issue was corrected after screenshot review.
- Phase 5 Task 8: `/` redirects signed-in sessions to `/home`; `/home` redirects signed-out visitors to `/sign-in?next=/home`. Playwright confirmed the signed-out `/home` redirect; the signed-in root redirect remains unverified without an authenticated session.
- Phase 5 Task 9: `/home` includes the local-time greeting, four role-aware quick actions, the first-listing starter card, seven material links, up to four of the user's own listings, and the activity empty state. New-near-you is omitted until real records are available. Playwright captured `/sign-in`, `/sign-up`, `/account`, and `/home` requests at all four widths in ignored `qa/`; signed-out `/account` and `/home` screenshots show the expected redirect to `/sign-in`. Authenticated `/account` and `/home` visuals and the sign-up/edit/sign-out end-to-end flow remain unverified because this environment has no authenticated session. The read-only Neon schema check could not complete from this environment.
- Signup phone validation follow-up: removed the browser-native `pattern` gate from the phone field because it blocked the reported valid international number before the form's Zod validation could run. The existing client and server Zod checks remain in place, so invalid numbers still receive inline validation. Awaiting lint, typecheck, build, and preview verification.
