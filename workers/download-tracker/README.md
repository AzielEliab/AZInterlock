# AZInterlock download tracker

Worker name: `azinterlock-download-tracker`.

This source is the landing and counted download. It is not deployed. Tests and a pull request do not deploy it and do not create Cloudflare resources. A deploy happens only after an explicit operator OK, a new KV namespace, and Cloudflare login.

Expected route after that deploy: `https://azinterlock-download-tracker.vibelock.workers.dev/`

That host currently has no Worker route (HTTP 404, Cloudflare error 1042). Do not describe this tracker as LIVE.

`GET /download` and `GET /go` return `public/azinterlock-0.1.0.tar.gz` with HTTP 200 (`Content-Type: application/gzip`, `Content-Disposition: attachment`). They do not redirect to GitHub. The archive is the repository tree at package.json version **0.1.0**. GitHub Releases has no asset. Do not invent another version.

The homepage stamps the everblooming sigil (`public/sigil.png`, the rose-star brand mark) as a visual mark only. It also includes AZInterlock `#hashtag` parts and an About Aziel section. Public identity is Aziel Eliab only.

## Count

KV binding `DOWNLOADS`. Create a new namespace titled `AZINTERLOCK_DOWNLOADS` and replace the placeholder id in `wrangler.toml` before deploy. The checked-in id is the all-zero placeholder `00000000000000000000000000000000`. Do not reuse another product's namespace.

Key layout: `azinterlock|owner|repo|branch|fork`.

`GET /` counts a page view. `GET /download` and `GET /go` count a download. Totals on `GET /count` and `GET /stats` sum every branch and fork. `POST /event` records a fork or branch when the caller sends `{owner,repo,branch,fork}`. Forks are always allowed.

Human/bot display uses strategy (b): `views_bot = views - views_human` and the same for downloads. Threshold 30. Pre-split remainder displays as bot. Counters are never reset, sampled, or inflated.

`/v1`, `/mcp`, and `/v1/mesh/*` do not increment. GET never enables mesh. FragGate stays the executable door: `/v1/fraggate/*` and `/v1/mesh/*` proxy to aziel-runtime. This Worker does not run `compare-claims`.

## Local

```bash
cd workers/download-tracker
npm install
npm test
npx wrangler dev
```

Open the printed local URL. `GET /download` serves the archive from `public/`. `wrangler dev` simulates `DOWNLOADS` and does not need the live namespace id. Do not run `wrangler deploy` or `wrangler kv namespace create` from this tree until the operator replaces the placeholder id.

Rebuild the archive from the repository root:

```bash
node workers/download-tracker/scripts/pack-archive.mjs
```

## Before deploy

1. Cloudflare login for account `ac575a9b822bea2bed97d0ab73aed238`.
2. Create KV namespace `AZINTERLOCK_DOWNLOADS` and replace the all-zero id. Do not copy another product's namespace id.
3. The `AZIEL_RUNTIME` service binding expects the `aziel-runtime` Worker to already exist in that account. Without it, remove the binding; `/v1/fraggate/*` and `/v1/mesh/*` still fall back to `AZIEL_RUNTIME_ORIGIN`.
4. `workers_dev = true` publishes `azinterlock-download-tracker.<account-subdomain>.workers.dev`. The intended host uses the `vibelock` workers.dev subdomain.

Author: Aziel Eliab. Apache-2.0. Forks always allowed.
