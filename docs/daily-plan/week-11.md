# Week 11 — Thu, 11 Feb 2027 → Mon, 15 Feb 2027

**Phases:** Phase 8 – Hardening, Testing & Launch

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 71 | Thu 11 Feb | Security hardening |
| 72 | Fri 12 Feb | End-to-end tests (Playwright) |
| 73 | Sat 13 Feb | Reliability & monitoring |
| 74 | Sun 14 Feb | Buffer & weekly review |
| 75 | Mon 15 Feb | Final docs & v1.0.0 launch |

---

## Day 71 — Thu, 11 Feb 2027 — Security hardening

**Phase:** Phase 8 – Hardening, Testing & Launch  
**Requirement(s):** Security  
**Est. time:** 3–4 h

### Tasks
- [ ] Security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy) in `next.config.ts`
- [ ] `npm audit`, Dependabot enabled; rotate all secrets
- [ ] OWASP checklist: XSS (escaped HTML), CSRF (server actions), auth, rate limits, secret exposure

**Done when:** No high/critical vulnerabilities

**Commit:** `sec: hardening`

**Tell Claude:** _"Day 71 karo"_

---

## Day 72 — Fri, 12 Feb 2027 — End-to-end tests (Playwright)

**Phase:** Phase 8 – Hardening, Testing & Launch  
**Requirement(s):** Quality  
**Est. time:** 3–4 h

### Tasks
- [ ] Flows: login, add entry, import CSV, regenerate, change slug, create share link + password access, view logs
- [ ] Run Playwright against preview deployment in CI (or nightly)

**Done when:** E2E suite green

**Commit:** `test: playwright e2e`

**Tell Claude:** _"Day 72 karo"_

---

## Day 73 — Sat, 13 Feb 2027 — Reliability & monitoring

**Phase:** Phase 8 – Hardening, Testing & Launch  
**Requirement(s):** Reliability  
**Est. time:** 3–4 h

### Tasks
- [ ] Error monitoring (Sentry free tier or Vercel logs + alerts)
- [ ] Email/notification to admin when ingest fails 3 times
- [ ] Database backups: Neon point-in-time restore documented; YunoHost backups documented

**Done when:** Failure alert received in test

**Commit:** `feat: monitoring + alerts`

**Tell Claude:** _"Day 73 karo"_

---

## Day 74 — Sun, 14 Feb 2027 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 75 — Mon, 15 Feb 2027 — Final docs & v1.0.0 launch

**Phase:** Phase 8 – Hardening, Testing & Launch  
**Requirement(s):** All  
**Est. time:** 3–4 h

### Tasks
- [ ] Finish `docs/user-guide.md` (email format, admin features) and `docs/deployment.md`
- [ ] Final production deploy from `main`; smoke test every requirement in `00-project-overview.md`
- [ ] Tag `v1.0.0`; GitHub Release notes; handover

**Done when:** All requirements ticked; v1.0.0 live

**Commit:** `chore: release v1.0.0`

**Tell Claude:** _"Day 75 karo"_
