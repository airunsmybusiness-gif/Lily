# Lily

**One Person. Infinite Leverage.**

The digital headquarters for everything Lily builds — a living record of products,
experiments and writing, managed entirely from a built-in CMS.

## How it's put together

One application, one deployment:

- **Next.js (App Router)** — the public site, server-rendered
- **Payload CMS** — embedded at `/admin` ("the studio"); projects, ledger entries,
  notes, media and site settings are all editable there without touching code
- **SQLite** in development, **Postgres** in production (set `DATABASE_URI`)
- **Tailwind CSS** over a hand-set token system (`src/app/(frontend)/styles.css`)
- **Fraunces + IBM Plex Mono**, self-hosted

## Content model

| Where | What |
| --- | --- |
| **Projects** | Every product. Only a title, one-liner and status are required — case-study depth (problem, architecture, journey, roadmap, media…) grows as the work does. Supports drafts. |
| **Updates** | The Ledger. One entry per real event; powers the home stream, `/ledger` and each project's timeline. |
| **Notes** | The Notebook. Long-form writing with drafts. |
| **Settings / About** | Site name, tagline, links, and the About page. |

Every number shown on the site (product counts, entry counts, "on record since") is
computed from live content — nothing is hard-coded.

## Running it

```bash
cp .env.example .env   # set PAYLOAD_SECRET to a long random string
pnpm install
pnpm seed              # first run only: creates admin user + starter content
pnpm dev               # site at :3000, studio at :3000/admin
```

The seed prints the admin credentials (override with `SEED_ADMIN_EMAIL` /
`SEED_ADMIN_PASSWORD`). Change the password after first login.

## Deploying

Runs anywhere Node 20+ runs.

1. Set `DATABASE_URI` (Postgres recommended), `PAYLOAD_SECRET`, and
   `NEXT_PUBLIC_SERVER_URL` (the public URL).
2. `pnpm build && pnpm start`
3. Run `pnpm seed` once against the production database.

When using Postgres in production, manage schema changes with Payload migrations
(`pnpm payload migrate:create` / `pnpm payload migrate`) instead of dev push mode.

## Also included

RSS (`/feed.xml`), sitemap, robots, per-page metadata, dark/light themes with no
flash, reduced-motion support, and a colophon at `/colophon`.
