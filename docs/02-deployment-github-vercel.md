# 02 — Deployment: GitHub + Vercel

## Branch strategy
| Branch | Deploys to | Rule |
|---|---|---|
| `main` | Vercel **Production** | Changes arrive only by PR, and CI must pass |
| `dev` | Vercel **Preview** (stable preview URL) | Daily work |
| `feat/*` | Preview per PR | optional |

## One-time setup
1. **GitHub:** create the `tasklog` repo (private), push the scaffold, protect `main`.
2. **Vercel → Add New → Project → Import** `tasklog`. Framework: Next.js. Production branch: `main`.
3. **Storage tab:**
   - Add **Neon Postgres** (Marketplace). This injects `DATABASE_URL`.
   - Add a **Blob** store. This injects `BLOB_READ_WRITE_TOKEN`.
4. **Settings → Environment Variables:** add everything from `01-architecture.md` for Production and Preview. Use a separate Neon branch for Preview.
5. **Build command:** `prisma migrate deploy && next build`. The `postinstall` script runs `prisma generate`.
6. **Domains (optional):** add a custom domain such as `log.yourdomain.com`.

## Scheduling
`vercel.json` (a once-a-day safety net, which fits the Hobby plan):
```json
{ "crons": [{ "path": "/api/cron/tick", "schedule": "0 19 * * *" }] }
```
Vercel cron runs in UTC, so `0 19 * * *` UTC = 00:00 Pakistan time. Vercel sends `Authorization: Bearer $CRON_SECRET` automatically when `CRON_SECRET` is set.

`.github/workflows/schedule.yml` (the finer schedule):
```yaml
name: tick
on:
  schedule: [{ cron: "*/30 * * * *" }]
  workflow_dispatch:
jobs:
  tick:
    runs-on: ubuntu-latest
    steps:
      - run: curl -fsS -X POST -H "Authorization: Bearer ${{ secrets.CRON_SECRET }}" "${{ secrets.APP_URL }}/api/cron/tick"
```
Add `CRON_SECRET` and `APP_URL` under **GitHub → Settings → Secrets → Actions**. GitHub's scheduled workflows can run a few minutes late, which doesn't matter for a daily log.

## Release flow
1. Work on `dev`, push, and test on the preview URL.
2. On Sunday, open a PR `dev → main`. CI runs (lint, typecheck, tests).
3. Merge. Vercel deploys to production and migrations run in the build.
4. At milestones, tag `vX.Y.Z` and write GitHub Release notes.

## Rollback
Vercel → Deployments → pick the previous deployment → **Promote to Production**. If a migration broke something, restore the database from a Neon point-in-time branch.

## Vercel plan notes
- The **Hobby** plan is for personal, non-commercial use. If this is client or commercial work, budget for **Pro**.
- Check your plan's current function duration limits and cron limits. Keep ingest runs short by processing a batch of at most 50 mails per run.
