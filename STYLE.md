# STYLE.md — Trash Better Visual Specification

For public homepage and marketing pages, HOMEPAGE_V2.md overrides STYLE.md; logged-in app screens remain governed by STYLE.md.

**Version:** 2.0 (concrete spec; replaces the adjective-based v1)
**Rule of this document:** every instruction is a number, a token, a layout, or a pass/fail check. If something here seems vague, pick the nearest concrete value, record the choice in `PROJECT_STATUS.md`, and move on. Do not stop to ask about taste.

**Brand:** Trash Better — *Your waste deserves a better destination.*
**Look in one sentence:** a bright white page with a large serif headline, one rich green-lime-teal glow behind the hero, one deep-green gradient band, and a charcoal footer.

---

## 1. Decisions already made (do not reopen)

| Item | Decision |
|---|---|
| Page canvas | `#FFFFFF` everywhere a page or app screen begins |
| Footer | Charcoal `#111713`, full width, used on every public page |
| Display font | Instrument Serif (regular + italic only; it has no bold) |
| Interface font | Plus Jakarta Sans (400, 500, 600, 700) |
| Logo | Text wordmark "Trash Better" set in Instrument Serif until a logo is supplied |
| Currency display | Naira: `₦12,500`; thousands separators; no decimals unless the value has them |
| Contact method for the preview | "Contact on WhatsApp" button plus in-app enquiry later |
| People in photos | Allowed in: how-it-works panels, the glass tile, sign-in page. Not allowed in listing cards or the hero composition |
| Brand names visible on packaging in photos | Accepted when incidental to the material (e.g. crushed cans). Never use a photo where a brand is the subject, and never place a brand name in our own UI or copy |
| Build order | App first, cinematic landing page later (see `PHASES.md`). Until then `/` is the simple front door in §6.1 |

---

## 2. Design tokens

Create these exactly once, in `src/styles/tokens.css` (imported by the global stylesheet). Components must use tokens, never raw hex values.

```css
:root {
  /* Canvas and text */
  --white: #FFFFFF;
  --ink: #171D19;          /* body + headings on white. Contrast on white 17:1 */
  --slate: #4A554E;        /* secondary text. Contrast on white 7.8:1 */
  --muted: #66716A;        /* captions only, 13px+. Contrast on white 5.1:1 */
  --border: #E3E9E5;
  --surface: #F6F9F7;      /* only inside form fields, table headers, code blocks */

  /* Brand greens */
  --forest: #176B45;       /* primary buttons, links. White text on it: 6.5:1 */
  --forest-hover: #0F5636;
  --deep: #123D2B;         /* dark bands, button pressed state */
  --fresh: #35A866;        /* icons, chart fills, never body text */
  --lime: #B8E65A;         /* highlight chips and underlines, text on it must be --ink */
  --pale: #E5F7E9;         /* selected states, subtle tinted rows */

  /* Gradient support colours */
  --teal: #55C8B3;
  --sky: #8CCEF4;
  --sun: #F4E77A;

  /* Status (always paired with an icon + text, never colour alone) */
  --success: #137A3F;
  --warning: #9A6200;
  --danger:  #B42318;
  --info:    #1C5FA8;

  /* Gradients */
  --glow-hero:
    radial-gradient(52% 46% at 82% 18%, rgba(184,230,90,.70) 0%, rgba(184,230,90,0) 70%),
    radial-gradient(46% 42% at 96% 58%, rgba(85,200,179,.55) 0%, rgba(85,200,179,0) 70%),
    radial-gradient(40% 38% at 62% 92%, rgba(140,206,244,.50) 0%, rgba(140,206,244,0) 70%);
  --band-deep: linear-gradient(135deg, #123D2B 0%, #176B45 62%, #1F7A4D 100%); /* white text only */
  --band-light: linear-gradient(120deg, #DDF7E6 0%, #B7F0E4 55%, #D6EBFF 100%); /* ink text only */
  --accent-line: linear-gradient(90deg, #B8E65A, #55C8B3);                    /* 4px rules, underlines */
  /* Scrims (legibility overlays on photos only) */
  --scrim-tile: linear-gradient(to top, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 60%);
  --scrim-auth: linear-gradient(160deg, rgba(18,61,43,.80) 0%, rgba(23,107,69,.55) 60%, rgba(18,61,43,.25) 100%);

  /* Radius */
  --r-sm: 8px;    /* inputs, buttons, badges-with-text */
  --r-md: 16px;   /* cards, popovers */
  --r-lg: 24px;   /* hero images, bands */
  --r-pill: 999px;/* chips and badges ONLY */

  /* Shadow (two levels only) */
  --shadow-1: 0 1px 2px rgba(23,29,25,.06), 0 2px 8px rgba(23,29,25,.06);
  --shadow-2: 0 8px 24px rgba(23,29,25,.10), 0 2px 6px rgba(23,29,25,.06);

  /* Spacing: 4px base. Allowed values only: 4 8 12 16 20 24 32 40 48 64 80 96 120 */
  --container: 1200px;
  --gutter: 20px;          /* 32px from 768px up */
  --header-h: 64px;        /* 72px from 1024px up */
}
```

**Rules**
- Only one `--glow-hero` per page, placed behind the hero.
- `--band-deep` appears at most twice per page; `--band-light` at most once.
- No other gradients anywhere (the two scrims above are only for text legibility over photos). No gradient on cards, inputs, tables or buttons (exception: the single primary CTA in the hero may use `--forest` solid; do not gradient it).
- `--lime` is never used as a background for text smaller than 14px and never as text colour on white.
- Spacing outside the allowed list is a bug.

---

## 3. Typography

Load with `next/font/google`; expose as CSS variables `--font-display` and `--font-ui`. Set `font-display: swap`. Load only the weights listed above. Do not use any other font.

| Role | Font | Mobile (<768) | Desktop (≥1024) | Line height | Letter spacing |
|---|---|---|---|---|---|
| Hero H1 | Instrument Serif | `clamp(44px, 12vw, 56px)` | `clamp(64px, 7vw, 92px)` | 0.98 | -0.02em |
| Page H1 | Instrument Serif | 40px | 56px | 1.02 | -0.015em |
| Section H2 | Instrument Serif | 34px | 48px | 1.05 | -0.01em |
| Sub-heading H3 | Plus Jakarta Sans 600 | 20px | 24px | 1.25 | -0.005em |
| Listing title | Plus Jakarta Sans 600 | 17px | 18px | 1.3 | 0 |
| Body large | Plus Jakarta Sans 400 | 17px | 18px | 1.6 | 0 |
| Body | Plus Jakarta Sans 400 | 15px | 16px | 1.6 | 0 |
| Label / button | Plus Jakarta Sans 600 | 14px | 15px | 1.2 | 0 |
| Caption | Plus Jakarta Sans 500 | 13px | 13px | 1.4 | 0.01em |
| Big number (display) | Instrument Serif | 48px | 72px | 1 | -0.02em |

**Italic rule:** In every Hero H1 and Section H2, italicise at most one phrase of at most three words, using Instrument Serif italic. Never italicise body, labels, buttons, table cells, or form text.
**Hero H1 exact copy:** `Your waste deserves a` *`better destination.`* (second line italic, ink colour, with a 6px `--accent-line` underline offset 4px below the italic phrase on desktop).
**Line length:** body paragraphs max 62 characters wide (`max-width: 62ch`); hero sub-text max 480px.
**Alignment:** left-aligned by default. Centre only: the final CTA band heading and empty-state messages.

---

## 4. Layout system

- **Breakpoints:** base (0–639), `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.
- **Container:** `max-width: 1200px; margin-inline: auto; padding-inline: var(--gutter)`.
- **Grid:** 4 columns on mobile (16px gap), 8 on `md` (24px gap), 12 on `lg` (32px gap).
- **Section vertical padding:** 72px mobile, 96px `md`, 120px `lg`. Between a section's heading and its content: 40px mobile, 56px desktop.
- **Required test widths:** 375, 768, 1280, 1536 px. There must be no horizontal scroll at any width from 320 to 1920.

---

## 5. Components (exact specs)

### Buttons
| Variant | Background | Text | Border | Height | Padding-x | Radius |
|---|---|---|---|---|---|---|
| Primary | `--forest` | white | none | 48px (44px in dense tables) | 24px | `--r-sm` |
| Secondary | white | `--ink` | 1.5px `--ink` | 48px | 24px | `--r-sm` |
| Ghost | transparent | `--forest` | none | 44px | 16px | `--r-sm` |
| Danger | `--danger` | white | none | 48px | 24px | `--r-sm` |

States: hover → primary uses `--forest-hover`, secondary fills `--ink` with white text; active → `--deep`, `transform: translateY(1px)`; focus-visible → `outline: 2px solid --forest; outline-offset: 3px`; disabled → 45% opacity, `cursor: not-allowed`; loading → spinner 16px replaces the leading icon, label stays, button disabled. Transition: `background-color, color, transform` 150ms ease-out. Minimum width 120px. Icon gap 8px.

### Form fields
Label above field: 14px/600, `--ink`, 8px gap to input. Input: height 48px, padding-x 14px, 1.5px `--border` border, `--r-sm`, white background, 16px text (prevents iOS zoom). Focus: border `--forest` + 3px ring `rgba(23,107,69,.18)`. Helper text 13px `--muted`, 6px below. Error: border `--danger`, message 13px `--danger` with a 16px alert icon, linked via `aria-describedby`. Quantity input must render the number field and the unit select side by side (number 60%, unit 40%) as one joined control. Required fields marked with the word "Required" in the label, not just an asterisk.

### Listing card
- Width fills its grid cell; radius `--r-md`; border 1px `--border`; `--shadow-1`; hover → `--shadow-2` and translateY(-2px), 200ms.
- Image: 4:3, `object-fit: cover`, top radius `--r-md`, with a 1px inner overlay border `rgba(0,0,0,.06)`.
- Body padding 16px. Top-to-bottom: material category caption (13px `--muted`), title (listing title style, max 2 lines, ellipsis), quantity row, price row, divider 1px, footer row.
- Quantity row: `250 kg` in 16px/700 ink, followed by availability text in 13px.
- Price row: `₦180 / kg` 16px/600 `--forest`, or the word `Negotiable` in a `--pale` pill (12px/600 `--deep`). Never show both.
- Footer row: pin icon 16px + location text (14px `--slate`) on the left; seller-type text on the right (`Individual`, `Aggregator`, `Recycler`; 12px/600, text only with a 16px matching icon, no colour-only meaning).
- Sample/demo cards carry a top-left badge "Sample" (12px/600, white text on `--ink` at 80% opacity, 24px high, `--r-pill`).

### Badges and chips
Height 24px (chips 36px), padding-x 10px (chips 14px), `--r-pill`, 12px/600 (chips 14px/600). Selected chip: `--deep` background, white text. Unselected chip: white, 1px `--border`.

### Placeholder image (used until real photos exist)
Component `<MaterialPlaceholder category="…" ratio="4/3" />`: background `--band-light`, centred 64px line icon of the material in `--deep`, caption "Photo coming soon" 13px/500 `--deep` at the bottom-left with 16px inset. It must never contain emoji or stock imagery. It must be visibly a placeholder.

### Navigation
See §6.4 for the logged-out and logged-in states. Common rules: header height `--header-h`, white, sticky top; adds `border-bottom: 1px solid --border` after 8px of scroll. Left: wordmark (Instrument Serif 28px). Desktop centre/right: links Browse, How it works, For aggregators, For recyclers (15px/500, 32px gaps, active link has a 2px `--forest` bottom border). Right: Secondary "Sign in", Primary "List materials". Mobile: wordmark + menu button 44×44; menu opens a full-height white sheet sliding from the right, 250ms, with 56px-high link rows and the two CTAs pinned at the bottom.

### Feedback states
- **Loading:** skeleton blocks in `--surface` with a 1.4s shimmer; never a bare spinner for lists.
- **Empty:** centred 96px line illustration area, H3 title, one sentence, one primary button.
- **Error:** inline `--danger` message with icon plus a "Try again" ghost button; page-level errors use a 1px `--danger` bordered box with 16px padding.
- **Success:** toast bottom-centre on mobile, bottom-right on desktop, 4s, `--ink` background, white text, success icon.

### Tables / dashboards
Row height 56px; header row `--surface` 13px/600 uppercase 0.04em; sidebar 248px wide on `lg`+, bottom tab bar (5 items max, 64px high) on mobile; page content max 1120px; stat tiles show a number in Instrument Serif 48px and a 13px label, 3 tiles per row on desktop, horizontally scrollable on mobile. No gradients in dashboards except the page's 4px `--accent-line` top rule.

---

## 6. Page compositions

### 6.0 Site map (what exists and who sees it)

```
PUBLIC (logged out)                    APP (logged in)
/               Front door (§6.1)      /home          Home (§6.5)
                → full landing (§6.2)  /marketplace   Browse (same page, app header)
/marketplace    Browse materials       /sell          List materials
/marketplace/id Listing detail         /messages      Messages and offers
/how-it-works /safety /about           /profile       Profile, my listings, settings
/sign-in  /sign-up  (§6.3)             /requests      Bulk requests (business accounts)
```
Rules: a signed-in user who visits `/` is redirected to `/home`. `/marketplace` and listing pages are public; only contacting a seller requires sign-in. The header changes by auth state (§6.4); the pages do not.

### 6.1 Front door (built in Phase 2, used until the full landing page ships in Phase 8)
One screen plus the category strip; deliberately simple, same components as the rest of the app.
- Header (public, §6.4) → hero as in §6.2.2 but **without** the floating sample card and **without** the rotating-word effect (static H1, static `hero-main.webp` 4:3 image with `--glow-hero` behind it, single entrance fade-up) → material strip (§6.2.3 bento) → one-line "How it works" text row with three short sentences (Sellers, Aggregators, Recyclers) → footer.
- No tabs, no scroll story, no sample listing preview.

### 6.2 Full landing page (built in Phase 8; the sections below are the target)
Build exactly in this order. The motion plan for it is §6.6.

### 6.2.1 Header — see Navigation (public header, §6.4).

### 6.2.2 Hero (min-height 640px desktop, auto on mobile)
- Background: white with `--glow-hero` absolutely positioned over the right 60% of the section, `z-index: 0`.
- Desktop: 12-column grid. Text in columns 1–6, image composition in columns 7–12. Vertical align centre. Padding-block 96px.
- Text stack (top to bottom, gaps in brackets): small chip "Marketplace for recyclable materials" (16) → Hero H1 (24) → sub-text, 18px, `--slate`: "List PET bottles, cans, glass, paper and scrap metal. Find buyers, aggregators and recyclers." (32) → button row: Primary "List your materials", Secondary "Browse materials" (24) → text line 14px `--slate`: "Free to browse. Contact sellers on WhatsApp." (no claims about users, volumes or prices).
- Image composition (right): main image 4:3 (`hero-main.webp`), `--r-lg`, width 88% of the column, right-aligned; second image 1:1 (`hero-secondary.webp`), `--r-lg`, width 40%, overlapping the main image's bottom-left by 48px horizontally and 64px vertically, 6px white border; a floating "sample listing" card (width 260px, `--shadow-2`, `--r-md`, white) overlapping the main image's top-left by 24px, rotated -2°, showing: "PET bottles · 300 kg · Negotiable · Lagos" with the "Sample" badge. All three layers use real photos once supplied, otherwise `MaterialPlaceholder`.
- Mobile: stacked, text first; the image composition below it at full width with the main 4:3 image only (full width) plus the floating card at 80% width overlapping its bottom by 32px. Hero H1 uses the mobile size from §3.
- Entrance: H1, sub-text, buttons and image fade-up in sequence (see §8).

### 6.2.3 Material strip
Seven categories as a bento grid on `lg`: row 1 → Plastic bottles (span 5), Aluminium cans (span 4), Glass bottles (span 3); row 2 → Plastic containers (span 3), Tin and steel cans (span 3), Paper and cardboard (span 3), Scrap metals (span 3). Each tile: height 200px (row 1) / 160px (row 2), `--r-md`, photo background with `--scrim-tile` over it, category name in white 20px/600 bottom-left with 20px inset, "Browse" arrow icon bottom-right. Mobile: one horizontally scrolling row (`scroll-snap-type: x mandatory`), tiles 220×160, 12px gap, 20px peek of the next tile. Tiles are links to `/marketplace?category=…`.

### 6.2.4 How it works — segmented tabs
Section H2: "How *Trash Better* works" (italicise only "Trash Better"). Below it a segmented control with three tabs: **Sellers**, **Aggregators**, **Recyclers** (tab height 48px, selected tab `--deep` fill white text, container `--surface` with `--r-pill`). Panel for each tab: left column (cols 1–6) is a vertical list of four numbered steps (number in Instrument Serif 40px `--fresh`, title 18px/600, one sentence 15px `--slate`, 24px gap between steps); right column (cols 7–12) is one image 4:3 `--r-lg`. Content for the steps is taken from `USER_FLOWS.md`. Tabs are keyboard accessible (arrow keys), `role="tablist"`.

### 6.2.5 Sample marketplace preview
Heading row: H2 "Fresh on the *marketplace*" on the left, ghost link "View all materials →" on the right. Four listing cards (see Components) in a 4-column grid on `lg`, 2 on `md`, horizontal snap scroll on mobile (card width 280px). A caption under the grid in 13px `--muted`: "These are sample listings for demonstration. Real listings appear once sellers publish." Sample data lives in `src/data/sample-listings.ts` with an `isSample: true` field.

### 6.2.6 Aggregation band (`--band-deep`, white text)
Full-bleed, padding-block 96px, `--r-lg` on desktop only when inset by 20px from the viewport edge. Left (cols 1–6): H2 in white "Many small lots, *one bulk supply.*" and a 17px paragraph at 85% white explaining aggregation in two sentences. Right (cols 7–12): a diagram built from HTML/SVG: three small circles labelled "Individual sellers" feeding a larger circle "Aggregator", which feeds a rounded rectangle "Recycling company". Lines 2px `--lime`, nodes white with ink text. No numbers, no statistics.

### 6.2.7 Trust and safety
Two columns. Left (cols 1–5), sticky at `top: calc(var(--header-h) + 24px)`: H2 "Trade *carefully*", a 16px paragraph. Right (cols 7–12): five rows separated by 1px `--border`, each row 24px padding with a 32px serif number, 17px/600 title, 15px `--slate` sentence. Rows: (1) Check the listing details and photos. (2) Ask questions before agreeing a price. (3) Agree weight and quality before handover. (4) Meet in a safe, public place or use a trusted collection arrangement. (5) Trash Better does not process payments or guarantee prices. No badges, no "verified" claims.

### 6.2.8 Final call to action (`--band-light`, ink text)
Centred H2 "Give your materials a *better destination.*", one sentence, two buttons (Primary "List your materials", Secondary "Browse materials"). Padding-block 96px.

### 6.2.9 Footer (`#111713`, white text at 88% / 64% for secondary)
Padding-block 72px. Desktop: wordmark + tagline (cols 1–4), three link columns (cols 6–12: Marketplace, Company, Legal). Bottom row 1px `rgba(255,255,255,.12)` rule, copyright left, "Sample data is labelled on the site." right. Mobile: stacked, link columns in an accordion or 2-column grid.

---

### 6.3 Sign-in and sign-up (`/sign-in`, `/sign-up`)
- **Desktop (`lg`+):** two columns 50/50, full viewport height. Left: white, content vertically centred, `max-width: 400px`, wordmark pinned top-left at 32px inset. Right: `auth-side.webp` as a cover image with `--scrim-auth` over it; at the bottom-left (40px inset) the line "Your waste deserves a *better destination.*" in Instrument Serif 40px white (italic phrase only on the last two words), with a 14px caption "Marketplace for recyclable materials" in white at 85%.
- **Left column stack:** H1 (Page H1 style) "Welcome *back*" on sign-in, "Join *Trash Better*" on sign-up → 16px `--slate` sentence → secondary full-width "Continue with Google" button → divider line with the word "or" → fields (sign-in: email, password with show/hide toggle; sign-up: full name, email, phone/WhatsApp number, password) → primary full-width button (48px) → text link to switch page → 13px `--muted` terms line.
- **Mobile:** single column, no photo; a 4px `--accent-line` rule at the very top of the screen, wordmark 20px below it, then the same stack. Primary button sticks to the bottom of the viewport only on the sign-up page when the keyboard is closed.
- Errors appear under the field and in a summary box above the button (`aria-live="polite"`). Success redirects to `/home`.

### 6.4 Header states
| State | Left | Centre/links (desktop) | Right |
|---|---|---|---|
| Public (logged out) | Wordmark | Browse, How it works, For aggregators, For recyclers | Secondary "Sign in", Primary "List materials" (goes to sign-in if logged out) |
| App (logged in) | Wordmark → `/home` | Home, Marketplace, Messages | Search field 320px ("Search materials", opens `/marketplace?q=`), Primary "List materials", bell (Phase 12), avatar button 40px with menu: Profile, My listings, Settings, Sign out |

**Mobile, logged in:** top bar 56px (wordmark left, bell right) and a **bottom tab bar** 64px high plus the device safe-area inset, white, 1px top border, 5 items: Home, Marketplace, **Sell** (centre, a 56px `--forest` circle with a plus icon, raised 12px above the bar, `--shadow-2`), Messages, Profile. Labels 12px/600; active item in `--forest` with a 2px bar above the icon; inactive `--slate`. Page content gets `padding-bottom: 88px` so nothing hides behind the bar. **Mobile, logged out:** the public header with the menu sheet from §5.

### 6.5 Logged-in Home (`/home`)
Container as normal. Desktop: main column = cols 1–8, right rail = cols 9–12 (sticky below the header). Mobile: stacked in this order.
1. **Greeting row:** Page H1 "Good morning, *Amina*" (time-of-day greeting from the user's local time; italicise only the first name, max 3 words) and a 16px `--slate` line "What would you like to do today?".
2. **Quick actions:** four tiles, 4 across on desktop, 2×2 on mobile, each 112px high, `--r-md`, 20px padding, icon 24px top-left, label 16px/600 bottom-left. Tile 1 "List materials" uses `--deep` background with white text; the others are white with a 1px `--border`. Tiles: List materials → `/sell`; Browse materials → `/marketplace`; Messages → `/messages` (shows an unread count in a 20px `--forest` circle only when > 0); fourth tile is "Post a bulk request" for business accounts, otherwise "Add a business profile".
3. **Start here card** (shown only until the user has published their first listing): 2-column card, `--r-lg`, `--band-light` background. Left: H2-sized serif line "List your first *material*", three numbered steps (Take a photo, Add quantity and price, Publish), primary button "List materials". Right: `how-sellers.webp` 4:3 with `--r-md`. Mobile: image on top at 16:9 crop.
4. **Browse by material:** horizontally scrolling row of the 7 category tiles at 168×112 using the `cat-*` images with `--scrim-tile` and white 15px/600 labels.
5. **Your listings:** up to 4 `ListingCard`s with a status badge (Active, Paused, Sold) and a "View all" ghost link; empty state: "You have no listings yet" with a primary button.
6. **New near you:** up to 8 latest active listings in the user's state, in a snap-scroll row on mobile / 4-column grid on desktop; hidden entirely when there are none.
7. **Right rail "Your activity":** list of the latest 5 enquiries/messages/offers (avatar 36px, one-line summary, relative time). Empty state: "Nothing yet. Enquiries and messages will show up here."
No statistics, no percentages and no streaks are displayed unless computed from real records.

### 6.6 Landing page motion plan (Phase 8 only)
Every effect below carries meaning; there is no decorative motion. Technical rules: animate only `transform` and `opacity`; use `IntersectionObserver` and CSS transitions; scroll pinning uses `position: sticky`. At most one animation library, only if CSS cannot do it, and the landing page's JavaScript must stay ≤ 90KB gzipped. Mobile (< 1024px) gets no pinned scroll scenes: the same content appears as a stacked sequence with the §8 fade-up reveal.

| Scene | What happens | Exact behaviour |
|---|---|---|
| **A. Hero word cycle** | The eyebrow chip reads "For your *bottles*" and cycles through bottles → cans → cardboard → glass → containers | Every 2.8s the word slides up and out (translateY 0 → -100%, 250ms) and the next slides in from below. In the same moment the hero main image crossfades (600ms) to the matching `cat-*` photo (object-fit cover in the 4:3 frame). Pauses on hover and focus. Under reduced motion: static first word and `hero-main.webp`. The H1 never changes. |
| **B. From pile to listing** (desktop: pinned section 300vh tall; mobile: stacked) | Three steps tied to scroll progress | Left column text steps "1 Snap it", "2 List it", "3 Get offers" highlight in turn at 0–33%, 33–66%, 66–100% progress (the active step is full ink and has a 4px `--accent-line` at its left; inactive steps are 40% opacity). Right column stage: step 1 shows `how-sellers.webp` full frame; at step 2 the photo scales to 40% and moves into the top of a `ListingCard`, then the card's rows (title, quantity, `Negotiable` pill) fade in one at a time, 120ms apart; at step 3 two offer bubbles ("₦…" values from `sample-listings.ts`, each with a "Sample" badge) slide in from the right, 150ms apart. |
| **C. Category strip** | Tiles enter in a wave | Tiles fade-up with 60ms stagger when 15% visible; on hover a tile's photo scales 1.03 and the arrow icon moves 4px right. |
| **D. Aggregation diagram** | Shows many → one → one | Source nodes appear (opacity, 150ms stagger), then connecting lines draw with `stroke-dashoffset` over 800ms, then the aggregator node scales from 0.9 to 1, then the line to the recycler draws. Runs once at 40% visibility. |
| **E. How-it-works tabs** | Tab content change | Per §8 (200ms fade and 8px rise). The step numbers count up from 0 to their value over 400ms when the panel first appears. |
| **F. Section headings** | Italic phrase underline | The `--accent-line` under each H2's italic phrase draws left to right over 500ms when the heading is 60% visible, once. |

Not allowed on this page: cursor-following effects, parallax, marquee/ticker text, auto-playing video, counters of users or kilograms, confetti.
Performance checks: Chrome DevTools Performance panel at 4× CPU throttle: no long task over 120ms during scenes A–D and an average of at least 45fps while scrolling Scene B (record the numbers in the report). `prefers-reduced-motion` run: every scene displays its final state with no movement and all content is readable.

---

## 7. Imagery

**Photos come from the owner.** The agent must not download, hotlink, or generate photography. All files live in `public/images/` (supplied pre-cropped with the filenames below). When a file is missing, render `MaterialPlaceholder`. The owner's seven photos are already cropped to these slots.

| File | Photo | Used for | Ratio | Status |
|---|---|---|---|---|
| `hero-main.webp` | Clear PET bottles, close-up | Hero main image (§6.1, §6.2.2) | 4:3 | Supplied |
| `hero-secondary.webp` | Baled cardboard | Hero overlap image | 1:1 | Supplied |
| `cat-plastic-bottles.webp` | Clear PET bottles | Category tile / chip | 5:2 | Supplied |
| `cat-aluminium-cans.webp` | Crushed beverage cans | Category tile / chip | 2:1 | Supplied |
| `cat-glass-bottles.webp` | Woman dropping glass bottles in a bin | Category tile / chip | 3:2 | Supplied |
| `cat-plastic-containers.webp` | White jerrycans | Category tile / chip | 3:2 | Supplied |
| `cat-tin-cans.webp` | Steel food cans on wood | Category tile / chip | 3:2 | Supplied |
| `cat-paper-cardboard.webp` | Baled cardboard | Category tile / chip | 3:2 | Supplied |
| `cat-scrap-metal.webp` | — | Category tile / chip | 3:2 | **Missing** (placeholder) |
| `how-sellers.webp` | Woman photographing recyclables with her phone | How-it-works Sellers panel, Home "Start here" card, `/sell` photo-step guide, landing Scene B | 4:3 | Supplied |
| `how-aggregators.webp` | — | How-it-works Aggregators panel | 4:3 | **Missing** (placeholder) |
| `how-recyclers.webp` | — | How-it-works Recyclers panel | 4:3 | **Missing** (placeholder) |
| `sample-1.webp` … `sample-4.webp` | Jerrycans, cardboard bales, PET bottles, crushed cans | Sample listing cards (labelled "Sample") | 4:3 | Supplied |
| `auth-side.webp` | White jerrycans, wide | Sign-in / sign-up right panel (§6.3) | landscape ≥ 1200 wide, `object-fit: cover` | Supplied |

Where each file may and may not appear: landing, front door, marketplace category chips, Home, sign-in. **Never** use these stock photos as a real listing's image; real listings show only the seller's own uploads. On the marketplace page, the top row of category chips uses the `cat-*` files at 168×112.

**Photo brief for the missing images (and future shoots):** natural daylight, material fills at least 60% of the frame, neutral uncluttered background, brand names not the subject of the shot, shot slightly above eye level. People are allowed only where §1 permits.

**Performance budget (Nigerian mobile data):** WebP, quality 78. Hero main ≤ 140KB, other images ≤ 90KB each at their displayed size. Use `next/image` with explicit `sizes`; hero images `priority`, everything else lazy. Total landing page transfer on mobile ≤ 900KB excluding fonts.

---

## 8. Motion

| Interaction | Property | Duration | Easing |
|---|---|---|---|
| Hover on buttons, links | colour, background | 150ms | ease-out |
| Card hover | shadow, translateY(-2px) | 200ms | ease-out |
| Image hover inside card | scale 1 → 1.03 | 400ms | ease-out |
| Mobile menu | translateX(100% → 0) | 250ms | cubic-bezier(.2,.8,.2,1) |
| Tab panel change | opacity 0 → 1, translateY(8px → 0) | 200ms | ease-out |
| Hero entrance | opacity 0 → 1, translateY(16px → 0), stagger 80ms across H1, sub-text, buttons, image | 600ms each | cubic-bezier(.2,.8,.2,1) |
| Scroll reveals | same as hero, trigger at 15% visibility, once only | 500ms | same |

Under `@media (prefers-reduced-motion: reduce)`: all transforms removed, durations 0ms, opacity changes allowed at 100ms. No parallax. No infinite animations except the skeleton shimmer, which becomes static under reduced motion.

---

## 9. Accessibility checklist (all must pass)

- Text contrast ≥ 4.5:1 (≥ 3:1 for text ≥ 24px or ≥ 18.66px bold). White text is permitted only on `--forest`, `--deep`, `--ink`, `--band-deep`, `--danger`.
- Every interactive element ≥ 44×44px hit area.
- Visible focus ring on every focusable element: `outline: 2px solid var(--forest); outline-offset: 3px`; on dark backgrounds use white.
- One `<h1>` per page; headings never skip levels; landmarks `header`, `nav`, `main`, `footer`.
- Every meaningful image has descriptive alt text (what the material is, e.g. "Compressed bales of crushed aluminium cans"); decorative layers use `alt=""`.
- Status is communicated by icon and text, never colour alone.
- Forms: every input has a visible label; errors announced with `aria-live="polite"`.

---

## 10. Hard prohibitions (check each before finishing a UI task)

1. Any background other than `#FFFFFF` on the page body (bands and tinted rows listed above are allowed).
2. Inter, Roboto, Arial or system fonts as the visible typeface.
3. Three equal cards in a row used as a section layout more than once on the site.
4. Centre-aligned headings other than those listed in §3.
5. `backdrop-filter`/glassmorphism anywhere.
6. Emoji or generic clip-art as imagery or icons. Use one icon set only: Lucide, 1.75px stroke.
7. Numbers, user counts, kilograms recycled, ratings, testimonials, "verified" labels or logos of partners that are not real data supplied by the owner.
8. Gradients other than the four defined tokens and the two scrims.
9. Pill-shaped buttons.
10. Text over photos without the `--scrim-tile` overlay (§6.2.3).

---

## 11. Visual QA procedure (mandatory for every UI task)

1. Start the dev server.
2. Capture screenshots at 375, 768, 1280 and 1536 px with Playwright:
   ```bash
   npx playwright install chromium
   npx playwright screenshot --viewport-size=375,812 --full-page http://localhost:3000 qa/home-375.png
   # repeat with 768,1024 / 1280,800 / 1536,900
   ```
   Save into `qa/` (add `qa/` to `.gitignore`).
3. Run this check in the page console or a Playwright script at each width and record the result: `document.documentElement.scrollWidth <= window.innerWidth` must be `true`.
4. Fill in this table in your task report (pass/fail per row, no prose):

   | Check | 375 | 768 | 1280 | 1536 |
   |---|---|---|---|---|
   | No horizontal scroll | | | | |
   | Hero H1 within size range in §3 | | | | |
   | Hero glow visible, text contrast OK | | | | |
   | Images show correct ratio, no stretching | | | | |
   | All buttons ≥ 44px tall | | | | |
   | Footer is `#111713` | | | | |
   | Fonts loaded (Instrument Serif + Plus Jakarta Sans) | | | | |

5. List exactly three visual problems you found, fix them, and re-capture.
6. **If screenshots cannot be captured** (no browser available): say so in the report, state "Visual QA not performed", and ask the owner to provide screenshots. Do not mark the task complete.
