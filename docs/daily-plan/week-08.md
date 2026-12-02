# Week 8 — Thu, 21 Jan 2027 → Wed, 27 Jan 2027

**Phases:** Phase 5 – Admin Features; Phase 6 – Protected Links & Access Tracking

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 50 | Thu 21 Jan | Audit log |
| 51 | Fri 22 Jan | UI polish |
| 52 | Sat 23 Jan | Integration tests |
| 53 | Sun 24 Jan | Buffer & weekly review |
| 54 | Mon 25 Jan | Phase 5 review & release |
| 55 | Tue 26 Jan | Share links — create |
| 56 | Wed 27 Jan | Share links — access flow |

---

## Day 50 — Thu, 21 Jan 2027 — Audit log

**Phase:** Phase 5 – Admin Features  
**Requirement(s):** Security  
**Est. time:** 3–4 h

### Tasks
- [ ] Record admin actions: login, settings change, import, delete, slug change, share link create/revoke
- [ ] `/admin/settings/audit` read-only table

**Done when:** Every admin action is traceable

**Commit:** `feat(audit): admin audit log`

**Tell Claude:** _"Day 50 karo"_

---

## Day 51 — Fri, 22 Jan 2027 — UI polish

**Phase:** Phase 5 – Admin Features  
**Requirement(s):** Admin UI  
**Est. time:** 3–4 h

### Tasks
- [ ] Loading skeletons, empty states, toasts, confirm dialogs everywhere destructive
- [ ] Dark mode; keyboard accessibility; responsive tables

**Done when:** Lighthouse accessibility ≥ 90 on admin

**Commit:** `style: ui polish`

**Tell Claude:** _"Day 51 karo"_

---

## Day 52 — Sat, 23 Jan 2027 — Integration tests

**Phase:** Phase 5 – Admin Features  
**Requirement(s):** Quality  
**Est. time:** 3–4 h

### Tasks
- [ ] Postgres service in GitHub Actions for integration tests
- [ ] Tests for: ingest pipeline (with mocked IMAP), import, regenerate, schedule

**Done when:** CI runs integration tests green

**Commit:** `test: integration suite`

**Tell Claude:** _"Day 52 karo"_

---

## Day 53 — Sun, 24 Jan 2027 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 54 — Mon, 25 Jan 2027 — Phase 5 review & release

**Phase:** Phase 5 – Admin Features  
**Requirement(s):** Admin 1–4, 6, 7  
**Est. time:** 3–4 h

### Tasks
- [ ] Regression test all admin features on preview deployment
- [ ] Fix bugs; update docs; tag `v0.5.0`

**Done when:** All 7 admin options (except share links) done

**Commit:** `chore: release v0.5.0`

**Tell Claude:** _"Day 54 karo"_

---

## Day 55 — Tue, 26 Jan 2027 — Share links — create

**Phase:** Phase 6 – Protected Links & Access Tracking  
**Requirement(s):** Admin 5  
**Est. time:** 3–4 h

### Tasks
- [ ] `/admin/share`: create link → random token (`nanoid(24)`) URL `/s/[token]`
- [ ] Fields: password (no user id), expiry date-time, label, optional max views
- [ ] Store `bcrypt` hash only; show URL + password once with copy buttons

**Done when:** Share link created with expiry

**Commit:** `feat(share): create links`

**Tell Claude:** _"Day 55 karo"_

---

## Day 56 — Wed, 27 Jan 2027 — Share links — access flow

**Phase:** Phase 6 – Protected Links & Access Tracking  
**Requirement(s):** Admin 5  
**Est. time:** 3–4 h

### Tasks
- [ ] `/s/[token]`: password form → verify → signed httpOnly cookie scoped to that token (e.g. 12 h)
- [ ] Serve current report; expired link → friendly 410 page; revoked → 404
- [ ] Rate-limit wrong passwords per IP+token (5 / 15 min)

**Done when:** Correct password shows report; expired link blocked

**Commit:** `feat(share): access flow`

**Tell Claude:** _"Day 56 karo"_
