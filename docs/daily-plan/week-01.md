# Week 1 — Thu, 03 Dec 2026 → Wed, 09 Dec 2026

**Phases:** Phase 0 – Setup & Foundations; Phase 1 – Data Model, Auth & Admin Shell

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 1 | Thu 03 Dec | Requirements breakdown & GitHub repo |
| 2 | Fri 04 Dec | Next.js project scaffold |
| 3 | Sat 05 Dec | Connect Vercel & first deployment |
| 4 | Sun 06 Dec | Buffer & weekly review |
| 5 | Mon 07 Dec | Database: Postgres + Prisma |
| 6 | Tue 08 Dec | CI pipeline & test setup |
| 7 | Wed 09 Dec | Complete data model |

---

## Day 1 — Thu, 03 Dec 2026 — Requirements breakdown & GitHub repo

**Phase:** Phase 0 – Setup & Foundations  
**Requirement(s):** All  
**Est. time:** 3–4 h

### Tasks
- [x] Re-read the spec sheet; map every line to a requirement ID (see `00-project-overview.md`)
- [x] Create GitHub repo `tasklog` (private), add README, MIT/Proprietary LICENSE, Node `.gitignore`
- [x] Create branches `main` (production) and `dev` (preview); set `dev` as working branch
- [ ] Create GitHub Project board with columns Backlog / This Week / In Progress / Done
- [x] Create issues for every phase (P0–P8) with labels `phase:x`, `feature`, `bug`, `docs`

**Done when:** Repo + project board exist; every requirement has an issue

**Commit:** `chore: initial repository setup`

**Tell Claude:** _"Day 1 karo"_

---

## Day 2 — Fri, 04 Dec 2026 — Next.js project scaffold

**Phase:** Phase 0 – Setup & Foundations  
**Requirement(s):** —  
**Est. time:** 3–4 h

### Tasks
- [ ] `npx create-next-app@latest tasklog --ts --app --tailwind --eslint --src-dir --import-alias "@/*"`
- [ ] Add Prettier + `prettier-plugin-tailwindcss`, `.editorconfig`, `.nvmrc` (Node 22 LTS)
- [ ] Create folder structure from `01-architecture.md` (`src/lib`, `src/server`, `src/app/(admin)` …)
- [ ] Add `.env.example` with all variables listed in architecture doc
- [ ] Push to `dev`

**Done when:** `npm run dev`, `npm run lint`, `npm run build` all pass locally

**Commit:** `feat: scaffold Next.js app with TS + Tailwind`

**Tell Claude:** _"Day 2 karo"_

---

## Day 3 — Sat, 05 Dec 2026 — Connect Vercel & first deployment

**Phase:** Phase 0 – Setup & Foundations  
**Requirement(s):** Deployment  
**Est. time:** 3–4 h

### Tasks
- [ ] Import GitHub repo into Vercel; Production Branch = `main`, previews for `dev` + PRs
- [ ] Add `src/app/api/health/route.ts` returning `{ ok: true, version }`
- [ ] Add env var placeholders in Vercel (Production + Preview)
- [ ] Merge `dev` → `main` via PR; confirm production URL works
- [ ] Write first entry in `docs/progress-tracker.md`

**Done when:** `https://<project>.vercel.app/api/health` returns 200

**Commit:** `feat: health endpoint + vercel deployment`

**Tell Claude:** _"Day 3 karo"_

---

## Day 4 — Sun, 06 Dec 2026 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 5 — Mon, 07 Dec 2026 — Database: Postgres + Prisma

**Phase:** Phase 0 – Setup & Foundations  
**Requirement(s):** —  
**Est. time:** 3–4 h

### Tasks
- [ ] Create Neon Postgres via Vercel Marketplace (Storage tab) → auto-injects `DATABASE_URL`
- [ ] `npm i prisma @prisma/client`; `npx prisma init`
- [ ] Add `Setting` model (key/value JSON) as first table; `npx prisma migrate dev --name init`
- [ ] Add `"postinstall": "prisma generate"` and `"build": "prisma migrate deploy && next build"`
- [ ] Create `src/lib/db.ts` singleton Prisma client; test with health endpoint (`SELECT 1`)

**Done when:** Health endpoint reports `db: ok` on Vercel

**Commit:** `feat: prisma + neon postgres`

**Tell Claude:** _"Day 5 karo"_

---

## Day 6 — Tue, 08 Dec 2026 — CI pipeline & test setup

**Phase:** Phase 0 – Setup & Foundations  
**Requirement(s):** —  
**Est. time:** 3–4 h

### Tasks
- [ ] Install Vitest + `@vitest/coverage-v8`; add one sample unit test
- [ ] GitHub Actions `.github/workflows/ci.yml`: install → lint → typecheck (`tsc --noEmit`) → test
- [ ] Enable branch protection on `main` (PR required, CI must pass)
- [ ] Add PR template + `CONTRIBUTING.md` (commit convention: Conventional Commits)

**Done when:** PR to `main` shows green CI check

**Commit:** `ci: lint, typecheck and test workflow`

**Tell Claude:** _"Day 6 karo"_

---

## Day 7 — Wed, 09 Dec 2026 — Complete data model

**Phase:** Phase 1 – Data Model, Auth & Admin Shell  
**Requirement(s):** All  
**Est. time:** 3–4 h

### Tasks
- [ ] Add models: `AdminUser`, `TaskEntry`, `MailboxConfig`, `IngestRun`, `HtmlSnapshot`, `Archive`, `ShareLink`, `AccessLog`, `ImportBatch`, `AuditLog`
- [ ] Indexes: `TaskEntry(date desc)`, unique `TaskEntry.messageId`, `AccessLog(createdAt)`, unique `ShareLink.token`
- [ ] Enum `EntrySource { EMAIL, UPLOAD, MANUAL }`, `ArchiveType { DAILY, WEEKLY, MONTHLY, YEARLY, MANUAL }`
- [ ] Migration + `prisma/seed.ts` with 20 sample entries (incl. 2 on same day)

**Done when:** `npx prisma studio` shows all tables with seed data

**Commit:** `feat(db): full schema + seed`

**Tell Claude:** _"Day 7 karo"_
