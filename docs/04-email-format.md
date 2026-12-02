# 04 — Task Email Format

## Basic (default)
- **To:** `tasks@yourdomain.com` (the dedicated mailbox)
- **From:** an allowed sender address
- **Subject:** anything. If a subject filter is set (for example `[TASK]`), the subject must start with it.
- **Body:** the task description.

```
Subject: [TASK] EDI

Developed custom solution for EDI
```
The result is one row, dated with the email's sent date (Asia/Karachi), showing "Developed custom solution for EDI".

## Several tasks in one email (if "one line = one task" mode is on)
```
- Task 1 of the day.
- Task 2 of the day.
```
This gives two rows with the same date.

## Back-dating
Add a `Date:` line as the first line of the body:
```
Date: 2026-12-27
Implemented SAP for customer ABC Ltd
```
Accepted formats: `2026-12-27`, `2026/Dec/27`, `27/12/2026`.

## What gets removed automatically
- Signatures that start with `-- `
- Quoted replies (`On … wrote:`, lines starting with `>`)
- Attachments, which are ignored
- Bodies longer than 20 KB, which are truncated

## Dedicated mailbox options
| Option | Notes |
|---|---|
| YunoHost mail | Free if you run YunoHost; IMAP `993` |
| Zoho Mail | Free tier; IMAP needs to be enabled |
| Gmail | Requires 2FA + an **App Password**; IMAP `imap.gmail.com:993` |
