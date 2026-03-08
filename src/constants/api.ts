export const SPORTSDB_BASE_URL = 'https://www.thesportsdb.com/api/v1/json/3'

// Team / league IDs for TheSportsDB (https://www.thesportsdb.com)
// Premier League: eventsnextleague.php?id=4328, eventspastleague.php?id=4328
// Champions League: eventsnextleague.php?id=4480, eventspastleague.php?id=4480
// English League 1: eventsnextleague.php?id=4396, eventspastleague.php?id=4396
// Team example (next events for one team): eventsnext.php?id=133602 (Liverpool)
export const TEAM_ID_LIVERPOOL = '133602'
export const LEAGUE_ID_CHAMPIONS_LEAGUE = '4480'
export const LEAGUE_ID_PREMIER_LEAGUE = '4328'
export const LEAGUE_ID_ENGLISH_LEAGUE_1 = '4396'

// League names used for date-based event queries (eventsday.php expects league name, not ID)
export const LEAGUE_NAME_CHAMPIONS_LEAGUE = 'UEFA Champions League'
export const LEAGUE_NAME_PREMIER_LEAGUE = 'English Premier League'

// Polling for live score updates (15–20s per spec); cleaned up on unmount in useLeagueMatches.
export const POLLING_INTERVAL_MS = 18_000

// Featured leagues for the dashboard. Order controls display order (Champions League first).
export const FEATURED_LEAGUES = [
  {
    id: LEAGUE_ID_CHAMPIONS_LEAGUE,
    label: 'UEFA Champions League',
    priority: 0,
  },
  {
    id: LEAGUE_ID_PREMIER_LEAGUE,
    label: 'English Premier League',
    priority: 1,
  },
  {
    id: LEAGUE_ID_ENGLISH_LEAGUE_1,
    label: 'English League 1',
    priority: 2,
  },
] as const

// API-Sports (api-sports.io) league IDs - used when VITE_API_FOOTBALL_KEY is set.
export const API_SPORTS_LEAGUE_UCL = '2'
export const API_SPORTS_LEAGUE_PREMIER = '39'
export const FEATURED_LEAGUES_API_SPORTS = [
  { id: API_SPORTS_LEAGUE_UCL, label: 'UEFA Champions League', priority: 0 },
  { id: API_SPORTS_LEAGUE_PREMIER, label: 'English Premier League', priority: 1 },
] as const

/** Current season year for API-Sports (e.g. 2024 for 2024/25). */
export function currentSeasonYear(): number {
  const d = new Date()
  return d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1
}

export const ROUTES = {
  home: '/',
  matchDetails: (eventId = ':eventId') => `/match/${eventId}`,
} as const

