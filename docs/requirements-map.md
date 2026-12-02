# Requirements Map

Every line of the spec sheet mapped to a requirement ID, the phase that delivers it, and the GitHub issue that tracks it.
Full wording of each requirement: [00-project-overview.md](00-project-overview.md).

| Spec line | ID | Phase | Day(s) | Issue |
|---|---|---|---|---|
| Make the solution available in YunoHost | R1 | P7 | 64–70 | #8 |
| Also deploy online via GitHub + Vercel | R2 | P0 | 3, 5 | #1 |
| User sends an email with the finished task in the body | R3 | P2 | 15, 20 | #3 |
| Email goes to a dedicated email id | R4 | P2 | 15–16 | #3 |
| Code reads that mailbox every day (frequency configurable) | R5 | P2 | 17, 23–24 | #3 |
| Only new emails since the last run are fetched | R6 | P2 | 17 | #3 |
| Body + date extracted from each new email | R7 | P2 | 19–21 | #3 |
| Entries added to the top of an HTML file (Date \| Task Performed) | R8 | P3 | 27–30 | #4 |
| Archives kept automatically: 7 daily, 4 weekly, 12 monthly, 1 yearly | R9 | P4 | 37–42 | #5 |
| HTML file automatically available at a URL | R10 | P3 | 29–31 | #4 |
| Admin: regenerate the HTML at the click of a button | A1 | P3 | 34 | #4 |
| Admin: upload data from CSV/Excel that didn't come by email | A2 | P5 | 43–45 | #6 |
| Admin: change run frequency | A3 | P5 | 47 | #6 |
| Admin: change the mailbox it reads from | A4 | P2 / P5 | 16, 48 | #3, #6 |
| Admin: generate a URL with its own password (no user id) and an expiry date | A5 | P6 | 55–57 | #7 |
| Admin: create an archive copy of the HTML (with date-time) | A6 | P4 | 36 | #5 |
| Admin: the public URL can be changed | A7 | P3 | 33 | #4 |
| Every access recorded: IP, location, device type, date, time, etc. | T1 | P6 | 58–63 | #7 |

## Supporting phases (no spec line of their own)

| Phase | Purpose | Issue |
|---|---|---|
| P1 – Data Model, Auth & Admin Shell | Foundation for every admin option (A1–A7) | #2 |
| P8 – Hardening, Testing & Launch | v1.0.0 acceptance criteria 1–6 | #9 |

## Labels

`phase:0` … `phase:8`, `feature`, `bug`, `docs`.
