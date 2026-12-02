# Week 4 — Thu, 24 Dec 2026 → Wed, 30 Dec 2026

**Phases:** Phase 2 – Email Ingestion (IMAP); Phase 3 – HTML Generation & Public URL

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 22 | Thu 24 Dec | Sender whitelist & safety |
| 23 | Fri 25 Dec | Ingest API endpoint |
| 24 | Sat 26 Dec | Scheduling (changeable frequency) |
| 25 | Sun 27 Dec | Buffer & weekly review |
| 26 | Mon 28 Dec | Ingest history page & end-to-end test |
| 27 | Tue 29 Dec | HTML template design |
| 28 | Wed 30 Dec | HTML generator service |

---

## Day 22 — Thu, 24 Dec 2026 — Sender whitelist & safety

**Phase:** Phase 2 – Email Ingestion (IMAP)  
**Requirement(s):** Security  
**Est. time:** 3–4 h

### Tasks
- [ ] Accept mail only from `allowedSenders` (exact or `@domain`)
- [ ] Ignore attachments; cap body size (e.g. 20 KB); sanitise text
- [ ] Optional: mark processed mails as `\Seen` or move to `Processed` folder
- [ ] Log rejected mails count in `IngestRun`

**Done when:** Mail from unknown sender is ignored

**Commit:** `feat(mail): sender whitelist`

**Tell Claude:** _"Day 22 karo"_

---

## Day 23 — Fri, 25 Dec 2026 — Ingest API endpoint

**Phase:** Phase 2 – Email Ingestion (IMAP)  
**Requirement(s):** Req 5  
**Est. time:** 3–4 h

### Tasks
- [ ] `/api/cron/ingest` — requires `Authorization: Bearer ${CRON_SECRET}`
- [ ] Concurrency lock (row in `Setting` with expiry, or `pg_try_advisory_lock`)
- [ ] Set `export const maxDuration` within your Vercel plan limit
- [ ] Return JSON summary; errors captured in `IngestRun`

**Done when:** Calling endpoint with curl ingests mail on Vercel

**Commit:** `feat(api): secured ingest endpoint`

**Tell Claude:** _"Day 23 karo"_

---

## Day 24 — Sat, 26 Dec 2026 — Scheduling (changeable frequency)

**Phase:** Phase 2 – Email Ingestion (IMAP)  
**Requirement(s):** Req 5, Admin 3  
**Est. time:** 3–4 h

### Tasks
- [ ] `vercel.json` cron → `/api/cron/tick` once daily (Hobby limit) — safety net
- [ ] GitHub Actions `schedule.yml` (`cron: '*/30 * * * *'`) calls `/api/cron/tick` with secret
- [ ] `tick` reads frequency from DB → `shouldRunNow(settings, lastRun, now)` → runs ingest/archive only when due
- [ ] Unit tests for `shouldRunNow`

**Done when:** Changing frequency in DB changes behaviour without redeploy

**Commit:** `feat(cron): scheduler tick`

**Tell Claude:** _"Day 24 karo"_

---

## Day 25 — Sun, 27 Dec 2026 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 26 — Mon, 28 Dec 2026 — Ingest history page & end-to-end test

**Phase:** Phase 2 – Email Ingestion (IMAP)  
**Requirement(s):** Req 3–7  
**Est. time:** 3–4 h

### Tasks
- [ ] `/admin/mailbox/runs`: table of `IngestRun` with status badges & error details
- [ ] "Run now" button (server action → ingest)
- [ ] E2E: send 3 real emails → run → verify entries on Vercel production
- [ ] Tag release `v0.2.0`

**Done when:** Real emails appear as entries in production

**Commit:** `feat(admin): ingest history + run now`

**Tell Claude:** _"Day 26 karo"_

---

## Day 27 — Tue, 29 Dec 2026 — HTML template design

**Phase:** Phase 3 – HTML Generation & Public URL  
**Requirement(s):** Req 8  
**Est. time:** 3–4 h

### Tasks
- [ ] Self-contained HTML (inline CSS, no external fonts/JS) so it works when downloaded/archived
- [ ] Two-column table: **Date** | **Task Performed**, newest on top; date format `2026/Dec/31`
- [ ] Header (title, owner name), footer (`Last updated …`), print-friendly CSS, mobile layout

**Done when:** Static mock `templates/report.html` approved

**Commit:** `feat(html): report template`

**Tell Claude:** _"Day 27 karo"_

---

## Day 28 — Wed, 30 Dec 2026 — HTML generator service

**Phase:** Phase 3 – HTML Generation & Public URL  
**Requirement(s):** Req 8  
**Est. time:** 3–4 h

### Tasks
- [ ] `src/server/html/generate.ts`: query entries desc → render string
- [ ] Option: same-day entries as separate rows OR combined in one cell (bulleted) — from Settings
- [ ] HTML-escape every task text (XSS)
- [ ] Snapshot tests for both modes

**Done when:** Generated HTML matches spec image

**Commit:** `feat(html): generator`

**Tell Claude:** _"Day 28 karo"_
