# Nexora

**Your Digital Tool Universe** — a fast, responsive collection of practical browser-based tools.

Live domain target: `https://nexoraweb.kdns.fr`

## Included in this starter

- Responsive dark interface
- Search and category filters
- English / Persian interface toggle
- 12 browser-side tools
- Copyable results
- Cloudflare Pages Functions API
- D1 migration for feedback storage
- GitHub Actions syntax and structure validation

## Tools

Word counter, case converter, JSON formatter, Base64 encoder/decoder, URL encoder/decoder, password generator, UUID generator, QR content helper, HEX/RGB/HSL converter, length converter, SHA-256 hash, and calculator.

> Note: QR image rendering is intentionally not included in this first build. The QR tool currently validates and presents the input text; a QR library can be added after selecting a trusted dependency. The theme button is also a placeholder for the next iteration.

## Deploy to Cloudflare Pages

1. In Cloudflare Dashboard, open **Workers & Pages**.
2. Create a Pages project and connect this GitHub repository.
3. Framework preset: **None**.
4. Build command: leave empty.
5. Build output directory: `/` (repository root).
6. Deploy.

Cloudflare Pages Functions are served from the `functions/` directory.

## Configure D1

1. Create a D1 database named `nexora-db`.
2. Copy its database ID into `wrangler.toml`, replacing `REPLACE_WITH_YOUR_D1_DATABASE_ID`.
3. Apply the migration:
   ```bash
   npx wrangler d1 migrations apply nexora-db --remote
   ```
4. In the Pages project settings, bind the D1 database with binding name `DB`.

The `/api/health` endpoint reports whether the binding is available. The `/api/feedback` endpoint stores user feedback after D1 is configured.

## Custom domain

After the Pages project is deployed, open **Custom domains** and add `nexora.vc.ci`. The DNS zone for `vc.ci` must be managed by Cloudflare and the subdomain must be available to configure.

## Local development

```bash
npm install --save-dev wrangler
npx wrangler pages dev .
```

## Privacy

The included browser tools process their inputs locally in the browser. Feedback is only sent to `/api/feedback` when a client explicitly calls that endpoint. Do not submit passwords or sensitive personal data to feedback.

## License

MIT
