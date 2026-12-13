# AGENTS.md — Repository-wide instructions

## Brand identity
- **Project name:** Trash Better.
- **Tagline:** Your waste deserves a better destination.
- Use the exact name “Trash Better” in product-facing copy and project documentation. Do not rename, abbreviate, or invent an alternative brand name without owner approval.
- The brand idea is that recyclable materials should have a better destination than being casually discarded or burned: people can list, sell, discover, and source materials through a marketplace.
- Do not imply that the platform is a municipal waste collection service or general waste pickup service.

## Mission
Build a polished, reliable Trash Better marketplace that connects individual sellers, aggregators/bulk buyers, and recycling companies.

## Mandatory first steps
Before every task (keep reading short to save context):
1. Read this file.
2. Read section 0 and the **active phase section only** of `PHASES.md`, plus `PROJECT_STATUS.md`.
3. Read only the parts of `STYLE.md`, `PRODUCT_BRIEF.md`, `TECHNICAL_ARCHITECTURE.md` and `DATABASE_DESIGN.md` that the phase section points to.
4. Inspect the existing repository before editing anything.

## Phase control — highest priority
- Work only on the active phase and its explicitly approved tasks.
- Do not begin a later phase because it appears convenient.
- Do not silently expand scope or add speculative features.
- If a dependency, requirement, or decision is missing, use the default in `PHASES.md` §1 and record it in `PROJECT_STATUS.md`. Stop and ask only where a phase section says **STOP AND ASK**.
- Do not mark a phase complete until every acceptance criterion and required test has passed.
- At the end of a task, report commit hash(es), preview URL, files changed, behavior implemented, commands/tests run, results, known limitations, and the proposed next task.
- Update `PROJECT_STATUS.md` after verified work. Never claim work is complete merely because code was written.
- Commit and push after every task (see Git and deployment rules).

## Product rules
- This is a marketplace for recyclable materials, not a general household-waste pickup service.
- Core participants: individual sellers, aggregators/bulk buyers, and recycling companies.
- A person or organization may buy and sell. Do not make buying and selling mutually exclusive account types.
- An aggregator buys from multiple suppliers, consolidates materials, and may resell in bulk.
- Recycling companies may source directly from individuals or from aggregators.
- Listings must support photos, material category, quantity, unit, location, price/negotiable status, description, and availability.
- Buyers and sellers need a way to communicate and negotiate. Implement only when its phase is approved.
- Do not assume payment processing, escrow, logistics providers, identity verification, or commissions are in scope until explicitly approved.
- Do not fabricate listings, prices, impact metrics, verification badges, reviews, or business claims. Clearly label seed/demo data.

## Engineering rules
- Use TypeScript; avoid `any`. If unavoidable, explain why and isolate it.
- Prefer small, reusable, accessible components.
- Keep domain logic separate from presentation.
- Validate all untrusted input on the server.
- Never expose database credentials or secrets to the browser.
- Use environment variables and provide `.env.example` with placeholders only.
- Do not commit `.env`, credentials, tokens, private keys, or real personal data.
- Apply authorization on the server and in database access paths; hiding UI controls is not authorization.
- Use database migrations for schema changes. Do not make undocumented production schema changes.
- Handle loading, empty, success, and error states.
- Avoid unnecessary dependencies. Explain any significant new dependency.
- Do not introduce a second UI framework or database provider without approval.
- Do not use Supabase. The database provider is Neon PostgreSQL.

## Design rules
- `STYLE.md` is the visual source of truth.
- Read the design skill at `.agents/skills/premium-ui-design/SKILL.md` before significant UI work.
- Do not default to generic SaaS layouts, Inter-only typography, repeated card grids, or bland monochrome pages.
- Use a pure-white base canvas with restrained, intentional colour gradients and rich visual composition.
- The footer is charcoal `#111713` (decided in `STYLE.md`).
- Build mobile-first and inspect rendered pages at mobile and desktop sizes.
- Do not claim visual QA unless the page was actually rendered and inspected.

## Git and deployment rules (apply to every phase)
- The repository is on GitHub and connected to Vercel. Every push creates a live preview link; the owner watches changes there and uses git history to roll back.
- **Branches:** `main` is always deployable. Each phase is built on its own branch named `phase-<number>-<short-name>` (e.g. `phase-3-marketplace-ui`). Never commit directly to `main`; merge a phase branch into `main` only after the owner says "approved".
- **Commit after every numbered task** in the phase (not once at the end). One task = one commit = one push. Commit message format: `phase-<n>: <what changed>` (e.g. `phase-2: add Button and Input components`). Keep commits small and focused so any one can be reverted alone.
- **Before every commit:** run `npm run lint`, `npm run typecheck` and `npm run build`. Only push when all pass. If something fails and cannot be fixed quickly, do not push broken code; report it instead.
- **Push immediately after each commit** (`git push -u origin <branch>`), then record the commit hash and the preview URL (when available) in the task report.
- **At the end of a phase:** update `PROJECT_STATUS.md`, commit, push, and create a tag `phase-<n>-complete` on the final commit (`git tag phase-<n>-complete && git push origin phase-<n>-complete`). Merge to `main` only after owner approval.
- **Never** force-push, rewrite history (`rebase`, `reset --hard` on pushed commits, `commit --amend` after push), or delete branches/tags unless the owner asks. To undo something, use `git revert <hash>`.
- **Never commit** secrets, `.env*` (except `.env.example`), the `qa/` folder, or `node_modules`.
- **Database changes:** each migration is its own commit. Migrations must be additive where possible; any migration that drops or rewrites data needs owner approval first, because reverting code does not revert the database.
- If you cannot push (no remote, no credentials), stop and tell the owner exactly what is missing. Do not ask the owner to paste tokens into chat.

## Definition of done
A task is done only when:
- Its acceptance criteria are met.
- Relevant lint, typecheck, tests, and build checks pass (or failures are documented).
- Responsive and accessibility implications are checked.
- No unrelated scope was added.
- `PROJECT_STATUS.md` is updated with evidence.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
