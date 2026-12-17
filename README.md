# AZInterlock

Compare references from two distinct verifier domains without granting cross-domain authority.

Starter, not deployed. Node 20+, offline, no packages to install. Run `npm test` and `npm run preview -- fixtures/example.json`. All times are fixture-supplied Unix seconds; they are not trusted timestamps. Positive results are advisory only. No production credentials, network, writes, or receipts. See [GROK_HANDOFF.md](GROK_HANDOFF.md).

Download-tracker source is in [workers/download-tracker](workers/download-tracker/README.md). It is not deployed and it does not create Cloudflare resources.
