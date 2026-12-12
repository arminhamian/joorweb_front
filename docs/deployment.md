# Deployment

**وضعیت سند: Needs Review.** This label is not an approval. No secret, host key, or token belongs here.

## Panel publish on 12 Dec 2026 — users

Root Vite panel commit `1d386b4` was pushed to `joorweb_front/master` and its local `pnpm build` output was published to `/var/www/panel` on `joorweb.com`. The 21-file release was transferred to `/opt/joorweb/panel-release-1d386b4`; the main HTML, JavaScript, and CSS hashes matched the local build before replacement. The previous panel is preserved at `/opt/joorweb/panel-backup-20261212-1d386b4` and `/opt/joorweb/panel-previous-20261212-1d386b4`.

Published assets: `/assets/index-DLeviwQN.js` and `/assets/index-CR21SzPj.css`. After replacement, server-side HTTPS requests to `/dashboard` and both assets returned HTTP 200, and the published files' hashes matched the local build. Authenticated registration was not submitted during this publish. The company website was not changed.

## Previous panel publish on 12 Dec 2026

The root Vite panel built from commit `5b0a22e` and was published to `/var/www/panel` on `joorweb.com`. The previous panel directory is preserved at `/opt/joorweb/panel-backup-20261212-5b0a22e`. The release contains `/assets/index-CFwttDx9.js` and `/assets/index-C-ORWWID.css`. After the replacement, public HEAD requests to `https://panel.joorweb.com/dashboard` and the JavaScript asset both returned HTTP 200. Login and authenticated flows were not submitted during this publish. The company website under `/var/www/website` was not changed.

The older server facts below record the 8 Dec 2026 panel publish and 9 Dec audit. They are historical notes, not the current release described above.

## Two sites

| Host | What it is | During a panel publish |
|---|---|---|
| `joorweb.com` and `www.joorweb.com` | Company website. Files at `/var/www/website`. Service `joorweb-website` (Next.js). | Do not touch. |
| `panel.joorweb.com` | Vite React panel. Apache `DocumentRoot` `/var/www/panel`. `FallbackResource /index.html`. | Static files only. Replacing those files does not require an Apache reload. Do not change the vhost, SSL, Certbot, the backend, or the database. |

Which git tree produced the website under `/var/www/website` was not part of the panel publish record. Unknown.

## What was published

The publish built the working tree, not `master`.

Release id: `58b6cbdc3c1fadbe938e64754982a601518d2c64` plus the working tree on `feat/stores-return-cursor`, 0 staged, 51 unstaged, 27 untracked. Published 2026-12-08 19:28:49 Asia/Tehran.

`master` on the remote at that time was `0907db0a7e283f655a42d00153abe28b57ac9b32` (modules commit only). The live panel is the dirty working tree. `master` alone does not contain that panel.

The 9 Dec 2026 audit read the same branch, the same HEAD, and the same 0 / 51 / 27 counts before it edited documentation. It did not republish.

## Server paths from that publish

Recorded, not rechecked on 9 Dec 2026:

- `/opt/joorweb/source` is not a git checkout. The publish did not overwrite it.
- The build directory was `/opt/joorweb/tmp-panel-src-20261208-192134`.
- Source backup first: `/opt/joorweb/source-backup-20261208-192134`.
- Panel backup before replace: `/opt/joorweb/panel-backup-20261208-192849` (21 files). This is the panel rollback for that publish.
- `/opt/joorweb/rollback-20261202-205729` is the old website and the old panel vhost. It is not a copy of `/var/www/panel`. Do not use it as the panel rollback.

## Publish steps that were used

These steps describe that publish. They are not permission to publish again.

1. Archive the working tree. Exclude `node_modules`, `dist`, `.git`, `.turbo`, `tsbuildinfo`, and secret, env, and key files.
2. `pnpm install --frozen-lockfile`.
3. `pnpm build`, which is `tsc -b && vite build` in the root package.
4. Confirm `dist/index.html` and the JS and CSS it references exist.
5. Copy `dist` into `/var/www/panel`.
6. Delete the previous hashed assets.
7. Ownership `root:root`, directories `755`, files `644`.

Live assets after that publish: `/assets/index-DGptQSLu.js` and `/assets/index-B4oN9v60.css`. The local `dist/` in this checkout contains those same file names. This audit did not prove the server still serves them.

HTTP 200 was recorded for `/`, `/login`, and `/dashboard`, each with the same HTML document, because the panel is a single-page app. Login was not submitted.

## Local build check, not a server check

On 9 Dec 2026 the checkout’s `dist/index.html` and `dist/assets/index-DGptQSLu.js` and `dist/assets/index-B4oN9v60.css` were present. That only shows a previous local build output. It does not re-verify production.

## What a later publish must not do

- Do not build `master` and call it this panel.
- Do not reload or edit Apache, SSL, or Certbot for a static replace.
- Do not change `/var/www/website` or `joorweb-website`.
- Do not change the API, the database, or `/opt/joorweb/source` as if it were this git checkout.
- Do not treat `/opt/joorweb/rollback-20261202-205729` as the panel files.
