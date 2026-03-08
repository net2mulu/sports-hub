# The Sports Hub – v1.0

Standalone frontend client for football fixtures and match details built with React, Vite, TypeScript and Tailwind CSS.  
Data is sourced from the public [TheSportsDB](https://www.thesportsdb.com/) API.

## Getting started

```bash
cd sports-hub
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Tech stack

- React 18 + TypeScript
- Vite
- React Router
- Tailwind CSS (custom dark theme)

## Core screens

- **Dashboard (/)**  
  - Sidebar navigation and competition header.  
  - Top header with Matches / Standings tabs and filters.  
  - Upcoming fixtures and recent results with match cards.  
  - Data is refreshed every 20 seconds to simulate a live feed.

- **Match details (/match/:eventId)**  
  - Head‑to‑head score header with teams, scores and status.  
  - Events timeline column showing goals / cards / substitutions where available.

## Environment & API

**Default:** The project uses the free [TheSportsDB](https://www.thesportsdb.com/) API for fixtures and match details. No extra config is required.

**Optional – API-Sports Football v3:** For more reliable fixtures (by date and league), you can use [API-Sports](https://api-sports.io/documentation/football/v3). Get a key at [dashboard.api-football.com](https://dashboard.api-football.com/register), then:

1. Copy `.env.example` to `.env`
2. Set `VITE_API_FOOTBALL_KEY=your_key`
3. Restart the dev server

When set, the app uses API-Sports for fixtures and match details (Champions League and Premier League). Leagues and polling are configured in `src/constants/api.ts`.

## Build

```bash
npm run build
npm run preview
```

