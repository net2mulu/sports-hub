# Sports Hub

Football fixtures and match details — React, Vite, TypeScript, Tailwind.

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Features

- **Dashboard** — Fixtures and results; filter by date and competition.
- **Match detail** — Header (teams, score, cards, status) and **Events** timeline (goals, cards, subs, corners, etc.).
- **Theme** — Dark / light toggle (bottom-right).
- **Data source** — Toggle between **Remote** (API) and **Local** (offline) in the same floating panel.

## Why offline mode

The external APIs (TheSportsDB / API-Sports) were not comfortable for reliable development and demo (rate limits, incomplete or missing timeline data). So an **offline mode** is implemented: when you switch to **Local** in the app, fixtures and the match detail (including the full events timeline) are served from local JSON. This gives reviewers a consistent, fast experience without depending on the API.

## Optional: API key

Default is **Local** data. To use live APIs:

- **TheSportsDB** — used automatically when **Remote** is selected (no key).
- **API-Sports Football** — optional. Copy `.env.example` to `.env` and set `VITE_API_FOOTBALL_KEY=your_key`. When set, **Remote** uses this for fixtures.

## Build

```bash
npm run build
npm run preview
```

---

## For reviewers

- **Repo** — This is the `sports-hub` app only (no parent monorepo). Run everything from this folder.
- **Review flow** — Use **Local** data (floating switch) to see the full match detail and events timeline without API issues. Open any fixture and go to **Match details** → **Events**.
- **Design** — Match detail and events section follow the provided Figma (707px width, header + events block, card badges, short connector lines, goal ball icon, theme variables).
- **Fallback** — If the API returns no timeline for a match, the app falls back to local data so the Events view always shows a full timeline for the design match (Arsenal vs Liverpool).
- **Theme** — CSS variables in `src/index.css`; dark/light in `[data-theme="dark"]` and `[data-theme="light"]`.
