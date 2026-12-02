# 01 — Architecture

## Stack

| Layer | Vercel build | YunoHost build |
|---|---|---|
| Framework | Next.js (App Router, TypeScript) | same — `output: 'standalone'` |
| Database | PostgreSQL on Neon (Vercel Marketplace) | YunoHost PostgreSQL |
| ORM | Prisma | Prisma |
| File storage (reports/archives) | Vercel Blob (`STORAGE_DRIVER=blob`) | Local disk `DATA_DIR` (`STORAGE_DRIVER=local`) |
| Scheduler | GitHub Actions every 30 min + Vercel Cron daily → `/api/cron/tick` | systemd timer → `/api/cron/tick` |
| IMAP | `imapflow` + `mailparser` | same |
| Auth | Auth.js v5 credentials + bcrypt | same |
| Geo-IP | Vercel `x-vercel-ip-*` headers | MaxMind GeoLite2 (`maxmind`) |
| User-Agent | `ua-parser-js` | same |
| CSV / Excel | `papaparse`, `xlsx` (SheetJS) | same |
| UI | Tailwind + shadcn/ui + Recharts | same |
| Tests | Vitest, Playwright | same |

## Flow

```
 You ──email──▶ Dedicated mailbox (IMAP)
                      │
   GitHub Actions / Vercel Cron / systemd timer
                      │  every 30 min
                      ▼
              /api/cron/tick  (Bearer CRON_SECRET)
                      │ shouldRunNow(frequency)?
        ┌─────────────┼───────────────┬──────────────────┐
        ▼             ▼               ▼                  ▼
   Ingest mail   Regenerate HTML   Archive job       Purge old logs
   (new UIDs)    → storage          7/4/12/1
        │             │
        ▼             ▼
   PostgreSQL ◀── TaskEntry      current/report.html
                                      │
              ┌───────────────────────┴──────────────┐
              ▼                                      ▼
      /r/[publicSlug]  (public)          /s/[token] (password + expiry)
              └──────────── AccessLog (IP, geo, device, time) ───────┘
```

## Data model (Prisma, summary)

```prisma
model AdminUser    { id String @id @default(cuid()) email String @unique passwordHash String createdAt DateTime @default(now()) }
model TaskEntry    { id String @id @default(cuid()) date DateTime task String source EntrySource messageId String? @unique importBatchId String? createdAt DateTime @default(now()) @@index([date]) }
model MailboxConfig{ id String @id @default(cuid()) host String port Int secure Boolean username String passwordEnc String folder String @default("INBOX") allowedSenders String[] subjectFilter String? lastUid Int? uidValidity BigInt? active Boolean @default(true) updatedAt DateTime @updatedAt }
model IngestRun    { id String @id @default(cuid()) startedAt DateTime finishedAt DateTime? fetched Int @default(0) saved Int @default(0) skipped Int @default(0) rejected Int @default(0) status String error String? }
model HtmlSnapshot { id String @id @default(cuid()) hash String size Int path String generatedAt DateTime @default(now()) }
model Archive      { id String @id @default(cuid()) type ArchiveType path String label String? createdAt DateTime @default(now()) }
model ShareLink    { id String @id @default(cuid()) token String @unique label String? passwordHash String expiresAt DateTime maxViews Int? views Int @default(0) revoked Boolean @default(false) createdAt DateTime @default(now()) }
model AccessLog    { id String @id @default(cuid()) createdAt DateTime @default(now()) kind String linkId String? ip String country String? region String? city String? lat Float? lon Float? deviceType String? os String? browser String? userAgent String? referrer String? path String authOk Boolean? isBot Boolean @default(false) @@index([createdAt]) }
model ImportBatch  { id String @id @default(cuid()) fileName String rows Int createdAt DateTime @default(now()) }
model AuditLog     { id String @id @default(cuid()) action String detail Json? createdAt DateTime @default(now()) }
model Setting      { key String @id value Json }

enum EntrySource { EMAIL UPLOAD MANUAL }
enum ArchiveType { DAILY WEEKLY MONTHLY YEARLY MANUAL }
```

**Setting keys:** `publicSlug`, `publicEnabled`, `frequency`, `lastTickAt`, `report.title`, `report.owner`, `report.dateFormat`, `report.combineSameDay`, `logs.retentionDays`, `archive.keepManual`.

## Folder structure

```
tasklog/
├─ prisma/ (schema.prisma, migrations/, seed.ts)
├─ src/
│  ├─ app/
│  │  ├─ (auth)/login/
│  │  ├─ (admin)/admin/  dashboard, entries, mailbox, schedule, import,
│  │  │                  html, archives, share, logs, settings, account
│  │  ├─ r/[slug]/route.ts        # public report
│  │  ├─ s/[token]/               # password-protected share link
│  │  └─ api/ health/, cron/tick/, cron/ingest/, admin/...
│  ├─ server/
│  │  ├─ mail/ (fetch.ts, parse.ts, rules.ts, ingest.ts)
│  │  ├─ html/ (template.ts, generate.ts)
│  │  ├─ archive/ (retention.ts, job.ts)
│  │  ├─ share/  logs/  import/  schedule/
│  ├─ lib/ (db.ts, crypto.ts, storage/, geo/, auth.ts, tz.ts, ratelimit.ts)
│  └─ components/ (ui/, admin/)
├─ tests/ (unit/, integration/, e2e/, fixtures/eml/)
├─ .github/workflows/ (ci.yml, schedule.yml)
├─ vercel.json
└─ docs/
```

## Environment variables

| Name | Example | Notes |
|---|---|---|
| `DATABASE_URL` | `postgres://…` | Neon pooled URL / local |
| `AUTH_SECRET` | `openssl rand -base64 32` | Auth.js |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | — | first-run seed only |
| `ENCRYPTION_KEY` | 32-byte base64 | encrypts the IMAP password |
| `CRON_SECRET` | random | protects `/api/cron/*` |
| `APP_TIMEZONE` | `Asia/Karachi` | all report and archive dates |
| `APP_URL` | `https://tasklog.vercel.app` | absolute links |
| `STORAGE_DRIVER` | `blob` / `local` | |
| `BLOB_READ_WRITE_TOKEN` | auto (Vercel) | Blob store |
| `DATA_DIR` | `/home/yunohost.app/tasklog` | local driver |
| `GEO_DRIVER` | `vercel` / `maxmind` | |
| `MAXMIND_DB_PATH` | `…/GeoLite2-City.mmdb` | self-host |
| `SCHEDULER` | `external` / `internal` | |

## Key design decisions
- **Changing the frequency without a redeploy:** every scheduler calls one `tick` endpoint every 30 minutes. `tick` reads the frequency from the database and decides whether ingest or archive is due. Vercel Hobby cron only runs once a day, so GitHub Actions provides the finer schedule.
- **One codebase, two targets:** storage and geo-IP are abstracted behind drivers chosen by environment variables.
- **Self-contained HTML:** inline CSS only, so downloaded copies and archives look the same as the live report.
- **Security:** the IMAP password is encrypted at rest. Share-link passwords are stored only as bcrypt hashes. Task text is HTML-escaped. Cron endpoints need a secret.
