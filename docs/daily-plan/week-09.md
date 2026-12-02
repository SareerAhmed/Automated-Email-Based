# Week 9 — Thu, 28 Jan 2027 → Wed, 03 Feb 2027

**Phases:** Phase 6 – Protected Links & Access Tracking

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 57 | Thu 28 Jan | Share links — management |
| 58 | Fri 29 Jan | Access logging (part 1) |
| 59 | Sat 30 Jan | Geo-location |
| 60 | Sun 31 Jan | Buffer & weekly review |
| 61 | Mon 01 Feb | Access logs admin page |
| 62 | Tue 02 Feb | Analytics charts |
| 63 | Wed 03 Feb | Privacy & retention review |

---

## Day 57 — Thu, 28 Jan 2027 — Share links — management

**Phase:** Phase 6 – Protected Links & Access Tracking  
**Requirement(s):** Admin 5  
**Est. time:** 3–4 h

### Tasks
- [ ] Revoke, extend expiry, reset password, delete
- [ ] Columns: created, expires, views, last access, status
- [ ] Optional QR code for link

**Done when:** Links manageable from admin

**Commit:** `feat(share): management`

**Tell Claude:** _"Day 57 karo"_

---

## Day 58 — Fri, 29 Jan 2027 — Access logging (part 1)

**Phase:** Phase 6 – Protected Links & Access Tracking  
**Requirement(s):** Req 21  
**Est. time:** 3–4 h

### Tasks
- [ ] Log every hit on public URL & share links: IP (`x-forwarded-for` first value / `x-real-ip`), date-time, path, link id, referrer, user-agent, password success/fail
- [ ] Parse device type / OS / browser with `ua-parser-js`
- [ ] Write log asynchronously (`after()` from `next/server`) so page stays fast

**Done when:** Each visit creates an `AccessLog` row

**Commit:** `feat(logs): access logging`

**Tell Claude:** _"Day 58 karo"_

---

## Day 59 — Sat, 30 Jan 2027 — Geo-location

**Phase:** Phase 6 – Protected Links & Access Tracking  
**Requirement(s):** Req 21  
**Est. time:** 3–4 h

### Tasks
- [ ] On Vercel: read `x-vercel-ip-country`, `-country-region`, `-city`, `-latitude`, `-longitude` headers
- [ ] Self-hosted (YunoHost): MaxMind GeoLite2 local DB via `maxmind` package (free licence key)
- [ ] Store country, region, city, lat/long; bot flag via UA

**Done when:** Location visible for each log row

**Commit:** `feat(logs): geo location`

**Tell Claude:** _"Day 59 karo"_

---

## Day 60 — Sun, 31 Jan 2027 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 61 — Mon, 01 Feb 2027 — Access logs admin page

**Phase:** Phase 6 – Protected Links & Access Tracking  
**Requirement(s):** Req 21  
**Est. time:** 3–4 h

### Tasks
- [ ] `/admin/logs`: filters (date range, link, country, device, success/fail)
- [ ] Pagination; CSV export
- [ ] Row details drawer (full UA, headers summary)

**Done when:** Admin can filter and export logs

**Commit:** `feat(admin): access logs page`

**Tell Claude:** _"Day 61 karo"_

---

## Day 62 — Tue, 02 Feb 2027 — Analytics charts

**Phase:** Phase 6 – Protected Links & Access Tracking  
**Requirement(s):** Req 21  
**Est. time:** 3–4 h

### Tasks
- [ ] Visits per day (30 days), top countries, device split, top links (Recharts)
- [ ] Failed password attempts widget on dashboard

**Done when:** Charts render real data

**Commit:** `feat(admin): analytics`

**Tell Claude:** _"Day 62 karo"_

---

## Day 63 — Wed, 03 Feb 2027 — Privacy & retention review

**Phase:** Phase 6 – Protected Links & Access Tracking  
**Requirement(s):** Req 21  
**Est. time:** 3–4 h

### Tasks
- [ ] Setting: log retention days (default 365) — purge in `tick`
- [ ] Privacy note on share-link password page ("access is logged")
- [ ] Tag `v0.6.0`

**Done when:** Old logs purged automatically

**Commit:** `chore: release v0.6.0`

**Tell Claude:** _"Day 63 karo"_
