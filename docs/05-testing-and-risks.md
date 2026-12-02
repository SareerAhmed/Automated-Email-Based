# 05 — Testing Strategy & Risks

## Testing levels
| Level | Tool | What |
|---|---|---|
| Unit | Vitest | parser rules, date parsing, retention 7/4/12/1, `shouldRunNow`, crypto, HTML escaping |
| Integration | Vitest + Postgres (CI service) | ingest with mocked IMAP, import, regenerate, share-link verify |
| E2E | Playwright | login, entries, import, slug change, share link, logs |
| Simulation | script | 400 simulated days of archives → exactly 7/4/12/1 kept |
| Manual | checklist | real emails from Gmail/Outlook, mobile view, YunoHost install |

**Coverage targets:** at least 90% on `server/mail`, `server/archive` and `server/schedule`; at least 70% overall.

## Risks

| # | Risk | Impact | Mitigation |
|---|---|---|---|
| 1 | Vercel Hobby cron runs only once a day | Frequency can't be changed | GitHub Actions tick every 30 min, with the frequency read from the database |
| 2 | Vercel function timeout during a large IMAP fetch | Partial ingest | Batches of at most 50 mails; `lastUid` saved only after each batch succeeds |
| 3 | Gmail blocks basic IMAP login | Ingest fails | App Password, or a Zoho/YunoHost mailbox |
| 4 | Timezone bugs (Vercel runs in UTC) | Wrong dates or archive days | One `tz.ts` helper using `APP_TIMEZONE`, plus tests |
| 5 | Duplicate entries | Messy report | Unique `messageId`, UID tracking, duplicate check on import |
| 6 | YunoHost packaging takes longer than planned | Delay | Self-host mode built on Day 65; Sundays used as buffer |
| 7 | Geo-IP isn't available when self-hosting | Missing location | MaxMind GeoLite2 (free key) |
| 8 | Brute force on share-link passwords | Data leak | bcrypt, rate limit, expiry, logged failed attempts |
| 9 | XSS through email content | Security | Escape all task text and use a strict CSP |
| 10 | Personal-data rules for IP logging | Compliance | Retention setting, privacy note, purge job |

## Definition of Done (each day)
- [ ] Code builds, and `lint`, `typecheck` and tests pass
- [ ] Pushed to `dev` with a Conventional Commit message
- [ ] Vercel preview works
- [ ] Progress tracker updated
