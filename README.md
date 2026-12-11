# SMS Solution

Deploy this project to Cloudflare Workers.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=<REPO_URL>)

## Deploy

1. Fork this repository or use the Deploy to Cloudflare button above.
2. Cloudflare will create the Worker and its KV namespace binding (`DB`).
3. Add one Worker secret named `MASTER_KEY`. Use a long, random value (at least 32 random bytes). Never commit it.
4. Deploy the Worker.
5. Visit `https://YOUR-WORKER.workers.dev/setup`.
6. Enter `MASTER_KEY`, then configure the administrator account, upstream API token, panel URL, rate, daily limit, week start, support Telegram username, and site name.
7. Use **Test connection**, then save. Visit the home page and sign in.

For local development, copy `.dev.vars.example` to `.dev.vars` and replace the example value with a strong secret.

## Configuration and security notes

All application configuration is stored in the `config` KV record. Sensitive values are encrypted with AES-GCM using a key derived from `MASTER_KEY`; the administrator password is stored as a PBKDF2 hash. `MASTER_KEY` is never stored in KV or logged. Do not change it after setup without implementing a key-rotation migration.

The legacy `SESSION_SECRET` environment variable can be used to migrate encrypted user password-vault fields (`pwEnc` and `lamixPwEnc`) to the new key when old data is read. If the old deployment did not have `SESSION_SECRET`, old sessions will expire and old reversible vault passwords cannot be recovered; users should reset their passwords where necessary. User password hashes remain usable.

## Storage concurrency limitation

The existing application stores users and usage counters as shared JSON values in KV. KV does not provide atomic read-modify-write transactions, so concurrent writes can overwrite each other (lost updates), especially during signup, admin edits, and number assignment usage updates. The current per-isolate caches and short sequential operations reduce some contention but do not guarantee correctness across isolates. A future change should move mutable records to a Durable Object (strongly consistent serialized writes) or split storage into per-user keys with carefully designed counter updates. This deployment keeps the existing data layout to avoid a breaking storage migration.

## Development

- `npm install`
- `npm run dev`
- `npm run deploy`
