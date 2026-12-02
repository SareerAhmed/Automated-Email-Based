# TaskLog — Email-to-HTML Daily Work Log

TaskLog reads emails from a dedicated mailbox, pulls out the task text and the date from each one, and adds them to the top of an HTML report. The report is published at a URL you can change, and older versions are archived on a 7 daily / 4 weekly / 12 monthly / 1 yearly schedule. It also has password-protected share links that expire, logs every visitor, and can be installed on **Vercel** (from GitHub) or **YunoHost**.

- **Duration:** 75 days (~2.5 months) — **Thu 03 Dec 2026 → Mon 15 Feb 2027**
- **Effort:** ~3–4 h per working day, Sunday = buffer/review
- **Stack:** Next.js (App Router, TypeScript) · Prisma · PostgreSQL (Neon) · Vercel Blob · imapflow · Auth.js · Tailwind + shadcn/ui

## How we work together

1. Open the current week file in `docs/daily-plan/`.
2. Tell Claude: **"Day N karo"**. Claude writes the code for that day's tasks.
3. You run it, commit with the suggested message, and push to `dev`. Vercel builds a preview.
4. Tick the tasks and update `docs/progress-tracker.md`.
5. On Sunday, merge `dev` → `main` so it goes to production.

## Local development

Requires **Node 22** (see `.nvmrc`).

```bash
nvm use            # Node 22
npm install
cp .env.example .env.local   # fill in values as features need them
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run format` / `format:check` | Prettier (with Tailwind class sorting) |

Folder layout follows [docs/01-architecture.md](docs/01-architecture.md#folder-structure). Empty folders hold a `.gitkeep` until their phase fills them.

## Documents

| File | Purpose |
|---|---|
| [docs/00-project-overview.md](docs/00-project-overview.md) | Requirements, IDs, scope, acceptance criteria |
| [docs/01-architecture.md](docs/01-architecture.md) | Stack, diagram, data model, folders, env vars |
| [docs/02-deployment-github-vercel.md](docs/02-deployment-github-vercel.md) | GitHub + Vercel setup and release flow |
| [docs/03-yunohost-packaging.md](docs/03-yunohost-packaging.md) | How the app becomes a YunoHost package |
| [docs/04-email-format.md](docs/04-email-format.md) | How to write task emails |
| [docs/05-testing-and-risks.md](docs/05-testing-and-risks.md) | Test strategy, risks, mitigations |
| [docs/requirements-map.md](docs/requirements-map.md) | Spec line → requirement ID → GitHub issue |
| [docs/progress-tracker.md](docs/progress-tracker.md) | Daily status table (all 75 days) |
| [docs/daily-plan/week-01.md … week-11.md](docs/daily-plan/) | Detailed day-by-day plan |

## Timeline

| Phase | Days | Dates |
|---|---|---|
| Phase 0 – Setup & Foundations | Day 1–6 | 03 Dec → 08 Dec 2026 |
| Phase 1 – Data Model, Auth & Admin Shell | Day 7–14 | 09 Dec → 16 Dec 2026 |
| Phase 2 – Email Ingestion (IMAP) | Day 15–26 | 17 Dec → 28 Dec 2026 |
| Phase 3 – HTML Generation & Public URL | Day 27–35 | 29 Dec → 06 Jan 2027 |
| Phase 4 – Archives & Retention | Day 36–42 | 07 Jan → 13 Jan 2027 |
| Phase 5 – Admin Features | Day 43–54 | 14 Jan → 25 Jan 2027 |
| Phase 6 – Protected Links & Access Tracking | Day 55–63 | 26 Jan → 03 Feb 2027 |
| Phase 7 – YunoHost Packaging | Day 64–70 | 04 Feb → 10 Feb 2027 |
| Phase 8 – Hardening, Testing & Launch | Day 71–75 | 11 Feb → 15 Feb 2027 |

## Milestones

| Version | Target | Meaning |
|---|---|---|
| v0.1.0 | 16 Dec 2026 | Auth, admin shell, schema |
| v0.2.0 | 28 Dec 2026 | Emails ingested automatically |
| v0.3.0 | 06 Jan 2027 | **MVP:** public HTML report live |
| v0.4.0 | 13 Jan 2027 | Archives + retention |
| v0.5.0 | 25 Jan 2027 | All admin options |
| v0.6.0 | 03 Feb 2027 | Share links + visitor tracking |
| v1.0.0 | 15 Feb 2027 | YunoHost package + hardened release |
