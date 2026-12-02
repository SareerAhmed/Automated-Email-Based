# Week 6 — Thu, 07 Jan 2027 → Wed, 13 Jan 2027

**Phases:** Phase 4 – Archives & Retention

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 36 | Thu 07 Jan | Manual archive |
| 37 | Fri 08 Jan | Retention algorithm (7/4/12/1) |
| 38 | Sat 09 Jan | Scheduled archive job |
| 39 | Sun 10 Jan | Buffer & weekly review |
| 40 | Mon 11 Jan | Archives admin page |
| 41 | Tue 12 Jan | Archive viewing & timezone checks |
| 42 | Wed 13 Jan | Retention simulation & release |

---

## Day 36 — Thu, 07 Jan 2027 — Manual archive

**Phase:** Phase 4 – Archives & Retention  
**Requirement(s):** Admin 6  
**Est. time:** 3–4 h

### Tasks
- [ ] "Create archive now" button → copy current report to `archives/manual/2026-12-31_143005.html`
- [ ] Record `Archive` row (type MANUAL, label optional, createdAt)
- [ ] Manual archives excluded from automatic pruning (configurable)

**Done when:** Manual archive created with date-time name

**Commit:** `feat(archive): manual archive`

**Tell Claude:** _"Day 36 karo"_

---

## Day 37 — Fri, 08 Jan 2027 — Retention algorithm (7/4/12/1)

**Phase:** Phase 4 – Archives & Retention  
**Requirement(s):** Req 9  
**Est. time:** 3–4 h

### Tasks
- [ ] Pure function `selectToKeep(archives, now, tz)` → keep 7 daily, 4 weekly, 12 monthly, 1 yearly
- [ ] Rules: weekly = Sunday snapshot, monthly = 1st of month, yearly = 1 Jan
- [ ] Unit tests: year boundary, missing days, DST-free tz, duplicates

**Done when:** 100% coverage on retention module

**Commit:** `feat(archive): GFS retention`

**Tell Claude:** _"Day 37 karo"_

---

## Day 38 — Sat, 09 Jan 2027 — Scheduled archive job

**Phase:** Phase 4 – Archives & Retention  
**Requirement(s):** Req 9  
**Est. time:** 3–4 h

### Tasks
- [ ] In `tick`: once per day create DAILY snapshot; also WEEKLY/MONTHLY/YEARLY when date matches
- [ ] Prune expired archives (delete Blob + DB row)
- [ ] Record result in run log

**Done when:** Daily snapshot appears automatically

**Commit:** `feat(archive): scheduled snapshots`

**Tell Claude:** _"Day 38 karo"_

---

## Day 39 — Sun, 10 Jan 2027 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 40 — Mon, 11 Jan 2027 — Archives admin page

**Phase:** Phase 4 – Archives & Retention  
**Requirement(s):** Req 9, Admin 6  
**Est. time:** 3–4 h

### Tasks
- [ ] `/admin/archives`: tabs Daily/Weekly/Monthly/Yearly/Manual
- [ ] View (secured route), download, delete (manual), add note
- [ ] Storage usage indicator

**Done when:** All archive types browsable

**Commit:** `feat(admin): archives page`

**Tell Claude:** _"Day 40 karo"_

---

## Day 41 — Tue, 12 Jan 2027 — Archive viewing & timezone checks

**Phase:** Phase 4 – Archives & Retention  
**Requirement(s):** Req 9  
**Est. time:** 3–4 h

### Tasks
- [ ] Secure route `/admin/archives/[id]/view` streams stored HTML
- [ ] Verify all dates use `APP_TIMEZONE` (cron runs in UTC on Vercel!)
- [ ] Tests for timezone conversion

**Done when:** Archive dates correct in Pakistan time

**Commit:** `fix(archive): tz handling`

**Tell Claude:** _"Day 41 karo"_

---

## Day 42 — Wed, 13 Jan 2027 — Retention simulation & release

**Phase:** Phase 4 – Archives & Retention  
**Requirement(s):** Req 9  
**Est. time:** 3–4 h

### Tasks
- [ ] Script simulating 400 days of snapshots → assert final counts 7/4/12/1
- [ ] Fix edge cases; update docs
- [ ] Tag `v0.4.0`

**Done when:** Simulation passes

**Commit:** `chore: release v0.4.0`

**Tell Claude:** _"Day 42 karo"_
