# factorio-stuff

The landing page at **[factorio.dested.com](https://factorio.dested.com)** — a catalogue of my
Factorio mods, maps, and one experiment that didn't work.

## What it is

A single-page SSR site. No database, no auth, no API: every fact on the page is a literal in
`src/data/`, read out of each save's own `mapshot.json` and out of the mod repos' READMEs.

Each mod gets a full-width record rather than a card: masthead, the pitch beside a verbatim
quote from that repo's README, then the tables and code that README argues its design with —
Bulwark's wave archetypes and the measured damage bug, Bed Wars' collision-mask omission,
Gauntlet's tower families and hard counters, the first Bed Wars' match clock and AI tiers.

The map previews are the real renders. Each map's zoom-0 tiles are pulled straight from the
CDN that has served them for years (`https://dested.com/factoriomaps/...`), laid out in their
true grid and fit — not cropped — inside the card, so a tall save looks tall. Nothing is
rehosted here; the cards link to the live Leaflet viewers.

## Stack

Bun · Express 5 · React 19 · React Router 7 (SSR) · Tailwind 4 · Vite 6

## Run

```bash
bun install
bun run dev        # http://localhost:3000
bun run build      # dist/client + dist/server
bun run start      # production server
bun run typecheck
```

## Layout

```
server.ts              express entry; vite middleware in dev, dist/client in prod, /healthz
server/logger.ts       request logging + startup banner
index.html             SSR template (<!--app-html--> is the injection point)
src/
  entry-server.tsx     renderToString via createStaticHandler
  index.tsx            hydrateRoot
  app/routes.tsx       one route: / under a layout
  app/layout.tsx       sticky header + footer
  app/home.tsx         the whole page — hero, mods, maps, rig, scrap
  data/maps.ts         map metadata + tile/viewer URL builders + derived stats
  data/mods.ts         mod metadata + the README extracts each record quotes
  styles/app.css       theme tokens and the CSS motifs (chunk grid, conveyor, hazard)
```

## Deployment

Deployed by [Drydock](https://github.com/dested/drydock) onto the shared AWS box. `Dockerfile`,
`drydock.yaml`, and `.github/workflows/drydock.yml` are Drydock-managed — it overwrites them on
every re-wire, so don't hand-edit them.
