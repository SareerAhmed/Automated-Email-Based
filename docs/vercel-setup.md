# Vercel setup (Day 3)

Repo-side config is already in place: `vercel.json` and `GET /api/health`.
These steps are done once in the Vercel dashboard by the account owner.

## 1. Import the project
1. Sign in at <https://vercel.com> with GitHub.
2. **Add New → Project → Import** `SareerAhmed/Automated-Email-Based`
   (grant the Vercel GitHub app access to this repo if it isn't listed).
3. Framework Preset: **Next.js** (auto-detected). Root Directory: `./`.
   Leave Build/Install commands on their defaults for now. Prisma's
   `prisma migrate deploy && next build` is added on Day 5.
4. Click **Deploy**.

## 2. Branches
- **Settings → Environments → Production → Branch Tracking:** `main`.
- Every other branch (`dev`, PR branches) gets a Preview deployment automatically.
- Optional: **Settings → Domains → Add** `dev-<project>.vercel.app` and
  assign it to the `dev` branch for a stable preview URL.

## 3. Environment variable placeholders
**Settings → Environment Variables.** Add each key below for **Production** and
**Preview**. Real values come on the day each feature lands; a placeholder is fine now.

| Key | Now | Filled on |
|---|---|---|
| `APP_TIMEZONE` | `Asia/Karachi` | now |
| `APP_URL` | production URL, e.g. `https://<project>.vercel.app` | now |
| `STORAGE_DRIVER` | `blob` | now |
| `GEO_DRIVER` | `vercel` | now |
| `SCHEDULER` | `external` | now |
| `CRON_SECRET` | output of `openssl rand -base64 32` | now |
| `DATABASE_URL` | injected by Neon integration | Day 5 |
| `AUTH_SECRET` | `openssl rand -base64 32` | Day 8 |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | your admin login | Day 8 |
| `ENCRYPTION_KEY` | `openssl rand -base64 32` | Day 14 |
| `BLOB_READ_WRITE_TOKEN` | injected by Blob store | Day 29 |

Use different `CRON_SECRET` / `AUTH_SECRET` values for Preview and Production.

## 4. Region
`vercel.json` pins functions to `bom1` (Mumbai), the closest region to Pakistan.
When the Neon database is created on Day 5, pick **AWS ap-south-1 (Mumbai)** so the
app and database sit in the same region.

## 5. Verify
```bash
curl -i https://<project>.vercel.app/api/health
# HTTP/2 200
# {"ok":true,"version":"0.1.0","commit":"abc1234","env":"production",...}
```
`env` is `preview` on preview deployments. `commit` is the short Git SHA Vercel built.
