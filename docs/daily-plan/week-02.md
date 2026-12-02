# Week 2 — Thu, 10 Dec 2026 → Wed, 16 Dec 2026

**Phases:** Phase 1 – Data Model, Auth & Admin Shell

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 8 | Thu 10 Dec | Admin authentication (part 1) |
| 9 | Fri 11 Dec | Admin authentication (part 2) |
| 10 | Sat 12 Dec | Admin layout & navigation |
| 11 | Sun 13 Dec | Buffer & weekly review |
| 12 | Mon 14 Dec | Task entries CRUD |
| 13 | Tue 15 Dec | Dashboard page |
| 14 | Wed 16 Dec | Crypto utility & storage abstraction |

---

## Day 8 — Thu, 10 Dec 2026 — Admin authentication (part 1)

**Phase:** Phase 1 – Data Model, Auth & Admin Shell  
**Requirement(s):** Admin UI  
**Est. time:** 3–4 h

### Tasks
- [ ] Install Auth.js v5 (`next-auth@beta`) + `bcryptjs`
- [ ] Credentials provider: email + password checked against `AdminUser.passwordHash`
- [ ] Seed first admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD` env (only if no admin exists)
- [ ] Build `/login` page (form, error states)

**Done when:** Can log in/out locally

**Commit:** `feat(auth): credentials login`

**Tell Claude:** _"Day 8 karo"_

---

## Day 9 — Fri, 11 Dec 2026 — Admin authentication (part 2)

**Phase:** Phase 1 – Data Model, Auth & Admin Shell  
**Requirement(s):** Admin UI  
**Est. time:** 3–4 h

### Tasks
- [ ] `middleware.ts` protects `/admin/**` and `/api/admin/**`
- [ ] Login rate limit: max 5 failures / 15 min per IP (DB table or Upstash)
- [ ] `/admin/account` page: change password (current + new + confirm)
- [ ] Set `AUTH_SECRET` on Vercel; verify login on preview deployment

**Done when:** Unauthenticated access to `/admin` redirects to `/login` on Vercel

**Commit:** `feat(auth): route protection + rate limit`

**Tell Claude:** _"Day 9 karo"_

---

## Day 10 — Sat, 12 Dec 2026 — Admin layout & navigation

**Phase:** Phase 1 – Data Model, Auth & Admin Shell  
**Requirement(s):** Admin UI  
**Est. time:** 3–4 h

### Tasks
- [ ] Install shadcn/ui (button, input, table, card, dialog, toast, tabs, select, badge)
- [ ] Admin shell: sidebar → Dashboard, Entries, Mailbox, Schedule, Import, HTML & URL, Archives, Share Links, Access Logs, Settings
- [ ] Placeholder page per section; active-link highlight; mobile drawer

**Done when:** All admin pages reachable and responsive

**Commit:** `feat(admin): layout + navigation`

**Tell Claude:** _"Day 10 karo"_

---

## Day 11 — Sun, 13 Dec 2026 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 12 — Mon, 14 Dec 2026 — Task entries CRUD

**Phase:** Phase 1 – Data Model, Auth & Admin Shell  
**Requirement(s):** Data  
**Est. time:** 3–4 h

### Tasks
- [ ] `/admin/entries`: paginated table (Date, Task, Source, Created)
- [ ] Add / edit / delete entry via dialog (server actions + zod validation)
- [ ] Search by text, filter by date range & source
- [ ] Bulk delete with confirmation

**Done when:** Manual entries can be created/edited/deleted

**Commit:** `feat(entries): CRUD`

**Tell Claude:** _"Day 12 karo"_

---

## Day 13 — Tue, 15 Dec 2026 — Dashboard page

**Phase:** Phase 1 – Data Model, Auth & Admin Shell  
**Requirement(s):** Admin UI  
**Est. time:** 3–4 h

### Tasks
- [ ] Stat cards: total entries, entries this month, last ingest run (status/time), next scheduled run, archives count, visits last 7 days
- [ ] Recent activity list (last 10 entries)
- [ ] Quick actions: Run ingest now, Regenerate HTML, Create archive (wired later)

**Done when:** Dashboard renders real DB counts

**Commit:** `feat(admin): dashboard`

**Tell Claude:** _"Day 13 karo"_

---

## Day 14 — Wed, 16 Dec 2026 — Crypto utility & storage abstraction

**Phase:** Phase 1 – Data Model, Auth & Admin Shell  
**Requirement(s):** Security / YunoHost  
**Est. time:** 3–4 h

### Tasks
- [ ] `src/lib/crypto.ts`: AES-256-GCM encrypt/decrypt with `ENCRYPTION_KEY` (32-byte base64) — used for mailbox password
- [ ] Unit tests for crypto (round-trip, tamper detection)
- [ ] Define `StorageDriver` interface: `put`, `get`, `delete`, `list`, `url`
- [ ] Stub `BlobStorage` (Vercel Blob) and `LocalStorage` (filesystem, for YunoHost); choose via `STORAGE_DRIVER`
- [ ] Tag release `v0.1.0`

**Done when:** Crypto tests pass; storage interface compiles

**Commit:** `feat(core): crypto + storage interface`

**Tell Claude:** _"Day 14 karo"_
