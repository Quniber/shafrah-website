# Deploy — shafrah.qa

How the site gets from this repo to https://shafrah.qa/.

## Infrastructure

- **Host:** `89.116.20.89` (Ubuntu 24.04, DNS via `routedge.net`).
- **Orchestration:** Docker Compose stack at `/srv/shafrah-stack/` (service: `shafrah-website`).
- **Edge:** Caddy 2 container terminates TLS on 80/443 and reverse-proxies the site.
- **Site container:** `shafrah-stack-shafrah-website-1` — built from this repo's `Dockerfile`. Single-stage: `nginx:alpine` serves the **locally prerendered** `dist/` on port 80 with prerender-aware fallback (`try_files $uri $uri/index.html $uri/ /index.html`).
- **Source on server:** `/srv/shafrah-stack/shafrah-website/` is a plain directory (not a git clone). Deploys are done by prerendering locally, syncing the repo + `dist/` up, then rebuilding the container.

## Why prerender locally

The site is a React SPA, so plain `vite build` ships an empty `<div id="root"></div>` — invisible to AI crawlers (GPTBot, ClaudeBot, PerplexityBot) and to social-share previewers that don't execute JS. `npm run prerender` uses Puppeteer to walk every route in `scripts/prerender.js` and write fully-rendered HTML to `dist/{route}/index.html`. Bots see real content; humans still get the React app via hydration.

## Prerequisites (local)

- `rsync`, `ssh` — on macOS, stock.
- `sshpass` for non-interactive password auth: `brew install hudochenkov/sshpass/sshpass`.
- Credentials stored somewhere safe (password manager). Do **not** commit them.

Export the password for the session so it stays out of your shell history:

```sh
read -s SSHPASS && export SSHPASS
```

## Deploy

Run from the repo root on your machine.

### 1. Push to GitHub

```sh
git push origin main
```

GitHub is the source of truth but does **not** auto-deploy. The steps below are what actually updates the server.

### 2. Prerender locally

```sh
npm run prerender
```

Produces `dist/index.html` plus `dist/{about,services,portfolio,blog,contact,...}/index.html`, each containing fully rendered HTML (~50–80 KB) instead of the empty React shell (~13 KB). Verify with `wc -c dist/index.html` — anything under 30 KB means prerender failed silently.

### 3. Sync source + dist to the server

```sh
rsync -az --stats \
  --exclude 'node_modules' \
  --exclude '.git' \
  --exclude '.env' \
  --exclude '.env.*' \
  --exclude '._*' \
  --exclude '.DS_Store' \
  -e "sshpass -e ssh -o StrictHostKeyChecking=accept-new" \
  ./ root@89.116.20.89:/srv/shafrah-stack/shafrah-website/
```

Notes:
- **No `--delete`.** Other files on the server (logs, ad-hoc edits) should not be wiped.
- `node_modules` is excluded — not needed at runtime since the Dockerfile is now nginx-only.
- `dist/` is **included** (no longer excluded) — it carries the prerendered HTML the container serves.
- `.env*` is excluded — the stack's env lives at `/srv/shafrah-stack/.env` (Postgres creds, Gmail creds, etc.). Never overwrite it from here.

### 4. Rebuild the container and bring it up

```sh
sshpass -e ssh -o StrictHostKeyChecking=accept-new root@89.116.20.89 \
  'cd /srv/shafrah-stack && docker compose build shafrah-website && docker compose up -d shafrah-website'
```

Build takes ~3–5s now (no Node build step inside the image); the container is recreated with ~1–2s of downtime. Caddy, the HR stack, and the photos-ai stack are untouched.

### 5. Verify

```sh
# Bundle hash should change after each real content change
curl -sSL https://shafrah.qa/ | grep -Eo '/assets/index-[^"]+\.js' | head -1

# Prerendered routes return real content (>30 KB), not an empty shell
curl -sS -o /dev/null -w "%{size_download} bytes — %{http_code}\n" https://shafrah.qa/about
curl -sS -o /dev/null -w "%{size_download} bytes — %{http_code}\n" https://shafrah.qa/services

# AI-readiness checks
curl -sS https://shafrah.qa/llms.txt | head -5
curl -sS -A "ChatGPT-User/1.0" https://shafrah.qa/ | grep -c 'Shafrah'   # should be >> 0
```

For a content-level check, the prerendered HTML now contains real text — `curl` on any route returns the full content, not just the shell.

## Rollback

The previous image is kept by Docker until pruned. Quick revert:

```sh
ssh root@89.116.20.89
cd /srv/shafrah-stack
# Find prior image ID
docker images shafrah-stack-shafrah-website
# Retag the prior one as :latest and restart
docker tag <OLD_IMAGE_ID> shafrah-stack-shafrah-website:latest
docker compose up -d shafrah-website
```

For a source-level rollback, `git checkout <sha>` locally and re-run the deploy steps above.

## Troubleshooting

- **Site unchanged after deploy** — check the bundle hash (`curl / | grep /assets/index-`). If it hasn't moved, the container didn't pick up new source. Rerun `docker compose build --no-cache shafrah-website`.
- **Build fails in container** — run `npm run build` locally first; it uses the same Node 20 + Vite 7 setup.
- **502 / connection refused** — check `docker ps` for the container and `docker logs shafrah-stack-shafrah-website-1`.
- **Caddy not routing** — `cat /srv/shafrah-stack/Caddyfile` and `docker logs shafrah-stack-caddy-1`.

## Security TODOs

- Rotate the `root` password and switch to SSH key auth (`ssh-copy-id`).
- Disable password + root login in `/etc/ssh/sshd_config` (`PasswordAuthentication no`, `PermitRootLogin prohibit-password`).
- Create a non-root deploy user with access scoped to `/srv/shafrah-stack/` and the `docker` group.
- Consider wiring a GitHub Actions workflow so pushes to `main` run the rsync+build automatically (triggered via a deploy key or SSH action).
