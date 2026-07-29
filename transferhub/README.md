# TransferHub

Premium football transfer tracker — fees, rumours, market values, and the **Why?** behind every move.

## Quick start

```bash
cd transferhub
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Admin

- URL: `/admin/login`
- Email: `admin@transferhub.app`
- Password: `TransferHub!2026`

## What makes it different

Most trackers stop at **Player → Club · €XXm**.

TransferHub adds a structured **Why?** section:

- Contract expired
- Dream club
- Higher salary
- Tactical fit
- Coach requested
- FFP / financial reasons
- Sources + reliability scores

## Features

- Dark pitch-inspired UI with glassmorphism & motion
- Home: hero, trending, biggest, latest, rumours, featured players, clubs, leagues
- Transfer cards with fee vs market value, share, reliability
- Player & club pages (stats, timelines, charts, squad, net spend)
- Search + filters + sorting + pagination
- Rumours desk, records, window calendar, deadline countdown
- Favorites + notifications (local)
- Dark / light mode
- Secure admin (JWT, CSRF, rate limits, Zod validation)
- API adapter ready for API-Football / Sportmonks

## Environment

See `.env.example` for:

- `ADMIN_JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
- `FOOTBALL_API_PROVIDER`, `API_FOOTBALL_KEY`
- `NEXT_PUBLIC_SITE_URL`

## Architecture

```
src/
  app/           # routes + API
  components/    # UI, transfers, charts, layout
  data/          # typed mock dataset (swap for DB/API)
  lib/           # auth, format, api providers, types
  stores/        # favorites, theme, notifications
```

## License

Demo product scaffold — wire licensed data providers before commercial use of market values / imagery.
