# uabc-landing

Marketing site for **UABC.app**. Student-built campus app, not an official UABC product.

Sitio de marketing de **UABC.app**. App estudiantil de campus; no es un producto oficial de la UABC.

## Cut from uabc-web

These pages still **run in production from** [`UABCapp/uabc-web`](https://github.com/UABCapp/uabc-web) at [uabc.app](https://uabc.app). This repo is an extract of the public marketing surface so it can be deployed on its own later.

Páginas extraídas (código real, no un rewrite):

- `/` — `MirageLanding`
- `/blog`, `/blog/cuentas`
- `/terms`, `/terms/notice`, `/terms/agreement`
- `/privacy`
- `/status`, `/status/uptime`, `/status/sharding`

**Left in uabc-web** (do not move): dashboard, feed, ranking, maps, login, `/bienvenida`, `/profesor/*`, `/profile/*`, `/status/[number]` (public posts), `/admin`, schedule solver.

The landing and the student app shared one Next.js tree (HeroUI, ranking preview from the professor catalog, `/api/status`). Until this repo is deployed separately:

1. uabc.app keeps serving marketing **and** the app from uabc-web.
2. Login buttons still go to `/login` on the same origin.
3. Status pages still call `/api/status` on uabc-web. Point them at `https://uabc.app/api/status` when landing has its own host.
4. Ranking cards use a **snapshot** (`src/data/landing-ranking-preview.json`), not the live catalog.

## Deploy later

```powershell
npm ci
npm run dev
```

Then attach this repo in Cloudflare (Pages/Workers) on a marketing hostname, and keep `uabc.app` on uabc-web. Reinstall the GitHub App / Cloudflare Git integration on the **UABCapp** org if they still point at `diaaney/UABC-App`.
