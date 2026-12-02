# 00 — Project Overview & Requirements

## Goal
Each time you finish a task, you send an email describing it to a dedicated mailbox. The system reads that mailbox on a schedule and turns the emails into a public (or password-protected) HTML work log. Newest entries go at the top. The log is archived automatically and every visit is tracked.

## Requirements (from the spec sheet)

| ID | Requirement | Phase | Day(s) |
|---|---|---|---|
| R1 | Make the solution available in **YunoHost** | P7 | 64–70 |
| R2 | Also deploy online via **GitHub + Vercel** | P0 | 3, 5 |
| R3 | User sends an email with the finished task in the body | P2 | 15, 20 |
| R4 | Email goes to a dedicated email id | P2 | 15–16 |
| R5 | Code reads that mailbox every day (frequency configurable) | P2 | 17, 23–24 |
| R6 | Only new emails since the last run are fetched | P2 | 17 |
| R7 | Body + date extracted from each new email | P2 | 19–21 |
| R8 | Entries added to the **top** of an HTML file (Date \| Task Performed) | P3 | 27–30 |
| R9 | Archive copies kept automatically: 7 daily, 4 weekly, 12 monthly, 1 yearly | P4 | 37–42 |
| R10 | HTML file automatically available at a URL | P3 | 29–31 |
| A1 | Admin: regenerate the HTML at the click of a button | P3 | 34 |
| A2 | Admin: upload data from CSV/Excel that didn't come by email | P5 | 43–45 |
| A3 | Admin: change run frequency | P5 | 47 |
| A4 | Admin: change the mailbox it reads from | P2/P5 | 16, 48 |
| A5 | Admin: generate a URL with its own password (no user id) and an expiry date | P6 | 55–57 |
| A6 | Admin: create an archive copy of the HTML (with date-time) | P4 | 36 |
| A7 | Admin: the public URL can be changed | P3 | 33 |
| T1 | Every access is recorded: IP, location, device type, date, time, etc. | P6 | 58–63 |

## Report format (target)

| Date | Task Performed |
|---|---|
| 2026/Dec/31 | Developed custom solution for EDI |
| 2026/Dec/30 | Ordered from Vendor new license |
| 2026/Dec/27 | Task 1 of the day. |
| 2026/Dec/27 | Task 2 of the day. Same day, some combine them |

A setting controls how same-day tasks appear: **separate rows** or **combined into one row**.

## In scope
- One admin (single-tenant). Multiple admins are a possible later addition.
- One report per installation.
- Vercel (cloud) and YunoHost (self-hosted) builds from the **same codebase**.

## Out of scope (v1)
- Multi-user / multi-report SaaS
- Sending emails from the app (apart from failure alerts)
- Attachments inside task emails

## Acceptance criteria for v1.0.0
1. Within one scheduled run, an email sent to the mailbox shows up at the top of the public report.
2. All 7 admin options (A1–A7) work in production.
3. Archive counts settle at 7/4/12/1 (proved by a simulation test).
4. A share link refuses a wrong password, stops working after its expiry, and logs every visit with IP, location and device.
5. `yunohost app install https://github.com/<you>/tasklog_ynh` installs a working app.
6. CI is green and there are no high or critical `npm audit` issues.
