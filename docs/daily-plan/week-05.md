# Week 5 — Thu, 31 Dec 2026 → Wed, 06 Jan 2027

**Phases:** Phase 3 – HTML Generation & Public URL

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 29 | Thu 31 Dec | Storage drivers |
| 30 | Fri 01 Jan | Auto-regeneration |
| 31 | Sat 02 Jan | Public report route |
| 32 | Sun 03 Jan | Buffer & weekly review |
| 33 | Mon 04 Jan | Changeable public URL |
| 34 | Tue 05 Jan | Regenerate button & preview |
| 35 | Wed 06 Jan | Phase 3 review & release |

---

## Day 29 — Thu, 31 Dec 2026 — Storage drivers

**Phase:** Phase 3 – HTML Generation & Public URL  
**Requirement(s):** Req 10  
**Est. time:** 3–4 h

### Tasks
- [ ] Implement `BlobStorage` with `@vercel/blob` (`put`, `del`, `list`, `head`) — enable Blob store in Vercel
- [ ] Implement `LocalStorage` (writes to `DATA_DIR`) for YunoHost
- [ ] Save generated file as `current/report.html`; record `HtmlSnapshot` (hash, size, generatedAt)
- [ ] Tests for LocalStorage

**Done when:** Generated report stored in Blob on Vercel

**Commit:** `feat(storage): blob + local drivers`

**Tell Claude:** _"Day 29 karo"_

---

## Day 30 — Fri, 01 Jan 2027 — Auto-regeneration

**Phase:** Phase 3 – HTML Generation & Public URL  
**Requirement(s):** Req 8, 10  
**Est. time:** 3–4 h

### Tasks
- [ ] Regenerate after ingest, entry CRUD, and import
- [ ] Skip write if content hash unchanged
- [ ] `revalidateTag('report')` after regeneration

**Done when:** New email → HTML updates automatically

**Commit:** `feat(html): auto regenerate`

**Tell Claude:** _"Day 30 karo"_

---

## Day 31 — Sat, 02 Jan 2027 — Public report route

**Phase:** Phase 3 – HTML Generation & Public URL  
**Requirement(s):** Req 10  
**Est. time:** 3–4 h

### Tasks
- [ ] Route `/r/[slug]` (and optional root redirect) serves current report with `text/html`
- [ ] Cache with tag `report`; `Cache-Control` sensible
- [ ] 404 when public access disabled

**Done when:** Public URL shows latest report

**Commit:** `feat(public): report route`

**Tell Claude:** _"Day 31 karo"_

---

## Day 32 — Sun, 03 Jan 2027 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 33 — Mon, 04 Jan 2027 — Changeable public URL

**Phase:** Phase 3 – HTML Generation & Public URL  
**Requirement(s):** Admin 7  
**Est. time:** 3–4 h

### Tasks
- [ ] Settings field `publicSlug` (validation: a–z, 0–9, `-`, 4–64 chars, reserved words blocked)
- [ ] Toggle `publicEnabled`; optional "rotate slug" (random) button
- [ ] Old slug stops working immediately (documented)
- [ ] Show full URL with copy button in `/admin/html`

**Done when:** Admin changes slug → new URL works, old returns 404

**Commit:** `feat(public): changeable slug`

**Tell Claude:** _"Day 33 karo"_

---

## Day 34 — Tue, 05 Jan 2027 — Regenerate button & preview

**Phase:** Phase 3 – HTML Generation & Public URL  
**Requirement(s):** Admin 1  
**Est. time:** 3–4 h

### Tasks
- [ ] `/admin/html`: "Regenerate now" button with toast + timestamp
- [ ] Sandboxed `<iframe>` preview of current report
- [ ] Download current HTML button

**Done when:** Admin can regenerate & preview

**Commit:** `feat(admin): regenerate + preview`

**Tell Claude:** _"Day 34 karo"_

---

## Day 35 — Wed, 06 Jan 2027 — Phase 3 review & release

**Phase:** Phase 3 – HTML Generation & Public URL  
**Requirement(s):** Req 3–10  
**Est. time:** 3–4 h

### Tasks
- [ ] Full flow on production: email → tick → entry → HTML → public URL
- [ ] Fix bugs found; update docs
- [ ] Tag `v0.3.0`

**Done when:** Core MVP live on Vercel

**Commit:** `chore: release v0.3.0`

**Tell Claude:** _"Day 35 karo"_
