# Week 10 — Thu, 04 Feb 2027 → Wed, 10 Feb 2027

**Phases:** Phase 7 – YunoHost Packaging

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 64 | Thu 04 Feb | YunoHost research & test VM |
| 65 | Fri 05 Feb | Make the app self-host ready |
| 66 | Sat 06 Feb | Create `tasklog_ynh` package (install) |
| 67 | Sun 07 Feb | Buffer & weekly review |
| 68 | Mon 08 Feb | Remaining YunoHost scripts |
| 69 | Tue 09 Feb | YunoHost testing |
| 70 | Wed 10 Feb | YunoHost documentation |

---

## Day 64 — Thu, 04 Feb 2027 — YunoHost research & test VM

**Phase:** Phase 7 – YunoHost Packaging  
**Requirement(s):** Req 1  
**Est. time:** 3–4 h

### Tasks
- [ ] Install YunoHost on a VM (VirtualBox) or cheap VPS; create test domain/subdomain
- [ ] Read packaging v2 docs + `example_ynh` repo; study an existing Node.js app package
- [ ] Decide: Next.js `standalone` + Node systemd service + PostgreSQL + nginx reverse proxy + LocalStorage

**Done when:** YunoHost admin panel reachable; packaging approach written down

**Commit:** `docs: yunohost approach`

**Tell Claude:** _"Day 64 karo"_

---

## Day 65 — Fri, 05 Feb 2027 — Make the app self-host ready

**Phase:** Phase 7 – YunoHost Packaging  
**Requirement(s):** Req 1  
**Est. time:** 3–4 h

### Tasks
- [ ] `next.config.ts` → `output: 'standalone'`
- [ ] `STORAGE_DRIVER=local`, `GEO_DRIVER=maxmind`, `SCHEDULER=internal` (node-cron calls tick) or systemd timer
- [ ] Read client IP from nginx `X-Real-IP`
- [ ] Test locally with `docker compose` (postgres) + `node .next/standalone/server.js`

**Done when:** App fully works without any Vercel service

**Commit:** `feat: self-host mode`

**Tell Claude:** _"Day 65 karo"_

---

## Day 66 — Sat, 06 Feb 2027 — Create `tasklog_ynh` package (install)

**Phase:** Phase 7 – YunoHost Packaging  
**Requirement(s):** Req 1  
**Est. time:** 3–4 h

### Tasks
- [ ] New repo `tasklog_ynh`: `manifest.toml` (v2), install questions (domain, path, admin email, admin password)
- [ ] Resources: `ports`, `system_user`, `install_dir`, `data_dir`, `database` (postgresql), `nodejs` version
- [ ] `scripts/install`: build/copy app, write `.env`, run `prisma migrate deploy`, seed admin
- [ ] `conf/nginx.conf`, `conf/systemd.service`, `conf/tasklog-tick.timer`

**Done when:** `yunohost app install` succeeds on VM

**Commit:** `feat(ynh): install script`

**Tell Claude:** _"Day 66 karo"_

---

## Day 67 — Sun, 07 Feb 2027 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 68 — Mon, 08 Feb 2027 — Remaining YunoHost scripts

**Phase:** Phase 7 – YunoHost Packaging  
**Requirement(s):** Req 1  
**Est. time:** 3–4 h

### Tasks
- [ ] `remove`, `upgrade`, `backup`, `restore`, `change_url`
- [ ] Back up `data_dir` (reports + archives) and database

**Done when:** Backup → remove → restore cycle works

**Commit:** `feat(ynh): lifecycle scripts`

**Tell Claude:** _"Day 68 karo"_

---

## Day 69 — Tue, 09 Feb 2027 — YunoHost testing

**Phase:** Phase 7 – YunoHost Packaging  
**Requirement(s):** Req 1  
**Est. time:** 3–4 h

### Tasks
- [ ] Run `package_linter` and `package_check`
- [ ] Test install on root path and sub-path (`/tasklog`)
- [ ] Fix issues; test upgrade from previous version

**Done when:** package_check level ≥ 5

**Commit:** `test(ynh): package check`

**Tell Claude:** _"Day 69 karo"_

---

## Day 70 — Wed, 10 Feb 2027 — YunoHost documentation

**Phase:** Phase 7 – YunoHost Packaging  
**Requirement(s):** Req 1  
**Est. time:** 3–4 h

### Tasks
- [ ] `doc/ADMIN.md` + `README.md` in `tasklog_ynh`
- [ ] Install command: `yunohost app install https://github.com/<you>/tasklog_ynh`
- [ ] Optional: open PR to YunoHost apps catalog

**Done when:** Another person can install from docs alone

**Commit:** `docs(ynh): install guide`

**Tell Claude:** _"Day 70 karo"_
