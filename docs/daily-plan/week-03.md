# Week 3 — Thu, 17 Dec 2026 → Wed, 23 Dec 2026

**Phases:** Phase 2 – Email Ingestion (IMAP)

> Daily effort assumption: ~3–4 focused hours (after office). Sunday = buffer / review.

| Day | Date | Task |
|---|---|---|
| 15 | Thu 17 Dec | Dedicated mailbox & IMAP spike |
| 16 | Fri 18 Dec | Mailbox settings page |
| 17 | Sat 19 Dec | IMAP fetch service |
| 18 | Sun 20 Dec | Buffer & weekly review |
| 19 | Mon 21 Dec | Email parsing |
| 20 | Tue 22 Dec | Task body format rules |
| 21 | Wed 23 Dec | Persistence & de-duplication |

---

## Day 15 — Thu, 17 Dec 2026 — Dedicated mailbox & IMAP spike

**Phase:** Phase 2 – Email Ingestion (IMAP)  
**Requirement(s):** Req 3–5  
**Est. time:** 3–4 h

### Tasks
- [ ] Create dedicated mailbox (e.g. `tasks@yourdomain` on Zoho/Gmail with App Password, or YunoHost mail)
- [ ] Enable IMAP; note host/port/TLS
- [ ] Throw-away script `scripts/imap-spike.ts` using `imapflow`: connect, list INBOX, print last 5 subjects
- [ ] Document mailbox setup in `docs/email-format.md`

**Done when:** Spike script prints real emails

**Commit:** `chore: imap spike`

**Tell Claude:** _"Day 15 karo"_

---

## Day 16 — Fri, 18 Dec 2026 — Mailbox settings page

**Phase:** Phase 2 – Email Ingestion (IMAP)  
**Requirement(s):** Admin 4  
**Est. time:** 3–4 h

### Tasks
- [ ] `/admin/mailbox`: host, port, secure, username, password, folder, allowed senders, subject filter
- [ ] Save to `MailboxConfig` with password encrypted
- [ ] "Test connection" button → server action connects via imapflow and reports success/error
- [ ] Never return decrypted password to the browser

**Done when:** Settings saved; test connection works with real mailbox

**Commit:** `feat(mailbox): settings + test connection`

**Tell Claude:** _"Day 16 karo"_

---

## Day 17 — Sat, 19 Dec 2026 — IMAP fetch service

**Phase:** Phase 2 – Email Ingestion (IMAP)  
**Requirement(s):** Req 5–6  
**Est. time:** 3–4 h

### Tasks
- [ ] `src/server/mail/fetch.ts`: connect, open folder, read `uidValidity`
- [ ] Fetch only messages with UID > `lastUid` (fallback `SINCE lastRunDate`)
- [ ] Reset UID state automatically if `uidValidity` changes
- [ ] Return raw sources; persist `lastUid` only after successful processing

**Done when:** Running service twice returns new mail only

**Commit:** `feat(mail): incremental imap fetch`

**Tell Claude:** _"Day 17 karo"_

---

## Day 18 — Sun, 20 Dec 2026 — Buffer & Weekly Review

**Phase:** —  
**Est. time:** 1–3 h

### Tasks
- [ ] Finish any unfinished task from this week
- [ ] Merge `dev` → `main` if stable; check Vercel production
- [ ] Update `docs/progress-tracker.md` (status + notes)
- [ ] Plan next week; move issues on the GitHub board

**Done when:** tracker updated, no red CI on `main`.

---

## Day 19 — Mon, 21 Dec 2026 — Email parsing

**Phase:** Phase 2 – Email Ingestion (IMAP)  
**Requirement(s):** Req 7  
**Est. time:** 3–4 h

### Tasks
- [ ] Parse with `mailparser.simpleParser`; prefer `text`, fallback `html-to-text`
- [ ] Extract date from `Date` header → convert to `APP_TIMEZONE` (Asia/Karachi)
- [ ] Strip signatures (`-- `), quoted replies (`On … wrote:`), and trailing whitespace
- [ ] Fixtures folder with 6 sample `.eml` files (Gmail, Outlook, plain, HTML-only, reply, forwarded)

**Done when:** Parser unit tests pass on all fixtures

**Commit:** `feat(mail): body + date extraction`

**Tell Claude:** _"Day 19 karo"_

---

## Day 20 — Tue, 22 Dec 2026 — Task body format rules

**Phase:** Phase 2 – Email Ingestion (IMAP)  
**Requirement(s):** Req 3, 7  
**Est. time:** 3–4 h

### Tasks
- [ ] Rule: one email = one entry by default; optional mode: each bullet/line = separate entry
- [ ] Optional override line `Date: 2026-12-27` inside body
- [ ] Optional subject filter (e.g. only subjects starting with `[TASK]`)
- [ ] Write `docs/email-format.md` with examples; unit tests for every rule

**Done when:** Format documented and tested

**Commit:** `feat(mail): parsing rules`

**Tell Claude:** _"Day 20 karo"_

---

## Day 21 — Wed, 23 Dec 2026 — Persistence & de-duplication

**Phase:** Phase 2 – Email Ingestion (IMAP)  
**Requirement(s):** Req 7  
**Est. time:** 3–4 h

### Tasks
- [ ] Save entries with `source=EMAIL`, `messageId` unique (skip duplicates)
- [ ] Create `IngestRun` record: startedAt, finishedAt, fetched, saved, skipped, error
- [ ] Wrap in transaction; idempotent re-runs

**Done when:** Re-running ingest never creates duplicates

**Commit:** `feat(mail): persist entries + run log`

**Tell Claude:** _"Day 21 karo"_
