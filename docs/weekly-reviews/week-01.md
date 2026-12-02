# Week 1 Review (Days 1–4, 03–06 Dec 2026)

## Done in the repo

| Day | PR | What |
|---|---|---|
| 1 | #10 | Repo setup, `main`/`dev` branches, labels, phase issues #1–#9, `docs/requirements-map.md` |
| 2 | #11 | Next.js 16 + TypeScript + Tailwind 4 scaffold, ESLint, Prettier, folder structure, `.env.example` |
| 3 | #12 | `/api/health`, `vercel.json` (bom1, `main` + `dev` deploys), `docs/vercel-setup.md` |
| 4 | this PR | Weekly review, progress tracker update |

The PRs are stacked: merge #10 → #11 → #12 → Day 4 into `dev`, in that order.

## Health check (run on the Day 4 branch, 02 Dec 2026)

- `npm run lint` ✅
- `npm run typecheck` ✅
- `npm run build` ✅ (routes: `/`, `/_not-found`, `/api/health`)
- `npx prettier --check .` ✅

No CI workflow yet; it is added on Day 6, so "no red CI on `main`" is trivially true for now.

## Still open (owner: Sareer, account side)

1. Merge the stacked PRs into `dev`, then `dev` → `main`.
2. GitHub Project board + repo visibility (Day 1).
3. Vercel import, env vars, live URL check of `/api/health` (Day 3, see `docs/vercel-setup.md`).

## Next week (Days 5–11)

| Day | Task | Needs from Sareer |
|---|---|---|
| 5 | Postgres (Neon) + Prisma, `db: ok` in health endpoint | Neon database via Vercel → Storage, so `DATABASE_URL` exists |
| 6 | Vitest + GitHub Actions CI, PR template, CONTRIBUTING | Turn on branch protection for `main` after CI is green |
| 7 | Full data model + seed | — |
| 8–9 | Admin login (Auth.js, rate limit, change password) | `AUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` on Vercel |
| 10 | Admin layout & navigation (shadcn/ui) | — |
| 11 | Buffer & weekly review | — |

## Risks / notes

- Day 5 is blocked on the Vercel project existing (Day 3 account steps). Code can still be written and tested against a local Postgres.
- Stacked PRs grow the longer they wait; merging #10–#12 before Day 5 keeps reviews small.
