# Week 7 — Thu, 14 Jan 2027 → Wed, 20 Jan 2027

**Phases:** Phase 5 – Admin Features

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 43 | Thu 14 Jan | CSV import (part 1) |
| 44 | Fri 15 Jan | Excel import |
| 45 | Sat 16 Jan | Import preview, validation & undo |
| 46 | Sun 17 Jan | Buffer & weekly review |
| 47 | Mon 18 Jan | Run frequency UI |
| 48 | Tue 19 Jan | Change mailbox — edge cases |
| 49 | Wed 20 Jan | HTML & report settings |

---

## Day 43 — Thu, 14 Jan 2027 — CSV import (part 1)

**Phase:** Phase 5 – Admin Features  
**Requirement(s):** Admin 2  
**Est. time:** 3–4 h

### Tasks
- [ ] `/admin/import`: upload `.csv` (max 5 MB)
- [ ] Parse with `papaparse`; column mapping UI (Date column, Task column)
- [ ] Date parser supporting `2026/Dec/31`, `2026-12-31`, `31/12/2026`, `12/31/2026` (user selects)

**Done when:** CSV parsed and shown in preview

**Commit:** `feat(import): csv parsing`

**Tell Claude:** _"Day 43 karo"_

---

## Day 44 — Fri, 15 Jan 2027 — Excel import

**Phase:** Phase 5 – Admin Features  
**Requirement(s):** Admin 2  
**Est. time:** 3–4 h

### Tasks
- [ ] Parse `.xlsx/.xls` with SheetJS (`xlsx`) – first sheet or selectable sheet
- [ ] Handle Excel serial dates
- [ ] Downloadable templates `tasklog-template.csv` / `.xlsx`

**Done when:** Excel file parsed like CSV

**Commit:** `feat(import): excel support`

**Tell Claude:** _"Day 44 karo"_

---

## Day 45 — Sat, 16 Jan 2027 — Import preview, validation & undo

**Phase:** Phase 5 – Admin Features  
**Requirement(s):** Admin 2  
**Est. time:** 3–4 h

### Tasks
- [ ] Preview table with per-row errors; skip invalid rows
- [ ] Duplicate detection (same date + same task text)
- [ ] Confirm → save with `source=UPLOAD`, `ImportBatch` id; regenerate HTML
- [ ] "Undo import" deletes a whole batch

**Done when:** Import → HTML shows uploaded rows; undo works

**Commit:** `feat(import): preview + undo`

**Tell Claude:** _"Day 45 karo"_

---

## Day 46 — Sun, 17 Jan 2027 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 47 — Mon, 18 Jan 2027 — Run frequency UI

**Phase:** Phase 5 – Admin Features  
**Requirement(s):** Admin 3  
**Est. time:** 3–4 h

### Tasks
- [ ] `/admin/schedule`: modes — every N hours / daily at HH:MM / weekly on day+time / manual only
- [ ] Show "next run" computed by `shouldRunNow` helper
- [ ] Note in UI: real resolution = GitHub Actions tick (30 min)

**Done when:** Frequency changes reflected in next-run time

**Commit:** `feat(schedule): frequency settings`

**Tell Claude:** _"Day 47 karo"_

---

## Day 48 — Tue, 19 Jan 2027 — Change mailbox — edge cases

**Phase:** Phase 5 – Admin Features  
**Requirement(s):** Admin 4  
**Est. time:** 3–4 h

### Tasks
- [ ] When username/host/folder changes → reset `lastUid`/`uidValidity`, ask "import from date"
- [ ] Keep history of mailbox changes in `AuditLog`
- [ ] Disable ingest if mailbox test fails 3 times; show alert on dashboard

**Done when:** Switching mailbox works without duplicates

**Commit:** `feat(mailbox): switch handling`

**Tell Claude:** _"Day 48 karo"_

---

## Day 49 — Wed, 20 Jan 2027 — HTML & report settings

**Phase:** Phase 5 – Admin Features  
**Requirement(s):** Req 8  
**Est. time:** 3–4 h

### Tasks
- [ ] Settings: report title, owner name, date format, combine same-day toggle, sort order, footer text
- [ ] Regenerate automatically on save

**Done when:** Changing title updates public report

**Commit:** `feat(settings): report options`

**Tell Claude:** _"Day 49 karo"_
