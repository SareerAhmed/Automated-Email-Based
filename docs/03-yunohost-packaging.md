# 03 — YunoHost Packaging

## Approach
- The same codebase is built with `output: 'standalone'`.
- It runs as a **systemd** service (Node LTS) behind YunoHost's **nginx**.
- It uses the YunoHost **PostgreSQL** database, **local storage** (`DATA_DIR`) and **MaxMind** geo-IP.
- A **systemd timer** calls `/api/cron/tick` every 30 minutes, replacing GitHub Actions.

## Package repo: `tasklog_ynh`
```
tasklog_ynh/
├─ manifest.toml          # packaging v2
├─ scripts/
│  ├─ install  remove  upgrade  backup  restore  change_url
│  └─ _common.sh
├─ conf/
│  ├─ nginx.conf
│  ├─ systemd.service
│  ├─ tick.service
│  ├─ tick.timer
│  └─ .env
├─ doc/ (DESCRIPTION.md, ADMIN.md)
└─ README.md
```

## manifest.toml (outline)
```toml
packaging_format = 2
id = "tasklog"
name = "TaskLog"
description.en = "Turn emailed task notes into a published HTML work log"
version = "1.0.0~ynh1"

[integration]
yunohost = ">= 11.2"
architectures = "all"
multi_instance = true
sso = false
ldap = false

[install]
  [install.domain]
  type = "domain"
  [install.path]
  type = "path"
  default = "/tasklog"
  [install.init_main_permission]
  type = "group"
  default = "visitors"
  [install.admin_email]
  type = "email"
  [install.password]
  type = "password"

[resources]
  [resources.sources.main]
  url = "https://github.com/<you>/tasklog/releases/download/v1.0.0/tasklog-standalone.tar.gz"
  sha256 = "<sha256>"
  [resources.system_user]
  [resources.install_dir]
  [resources.data_dir]
  [resources.permissions]
  main.url = "/"
  [resources.ports]
  main.default = 3000
  [resources.apt]
  packages = "postgresql"
  [resources.database]
  type = "postgresql"
```
Build the standalone tarball in a GitHub Actions release workflow, so the YunoHost server doesn't need to build Next.js itself. Install Node with the YunoHost nodejs helper in `_common.sh`, at the Node version the release was built with.

## Sub-path support
Installing under `/tasklog` needs Next.js `basePath`. Read it from `BASE_PATH` at **build** time, or install on the root of a subdomain (simplest, and recommended).

## Test checklist
- [ ] `package_linter` passes
- [ ] `package_check`: install, remove, upgrade, backup/restore, change_url
- [ ] Ingest works with a YunoHost mail account (`tasks@your-domain`)
- [ ] Visitor IP is correct (nginx passes `X-Real-IP`)

## Install command (for users)
```bash
sudo yunohost app install https://github.com/<you>/tasklog_ynh
```
