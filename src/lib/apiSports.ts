import type { SportsDbEvent } from '../types/sportsdb'
import type { ApiSportsFixtureResponseItem } from '../types/apiSports'

const BASE = 'https://v3.football.api-sports.io'

function getApiKey(): string | undefined {
  return typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_FOOTBALL_KEY != null
    ? String(import.meta.env.VITE_API_FOOTBALL_KEY).trim() || undefined
    : undefined
}

export function hasApiFootballKey(): boolean {
  return !!getApiKey()
}

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const key = getApiKey()
  if (!key) throw new Error('VITE_API_FOOTBALL_KEY is not set')
  const url = `${BASE}${path}`
  const res = await fetch(url, {
    signal,
    headers: { 'x-apisports-key': key },
  })
  if (!res.ok) throw new Error(`API-Sports request failed (${res.status})`)
  return res.json() as Promise<T>
}

function mapFixtureToEvent(item: ApiSportsFixtureResponseItem): SportsDbEvent {
  const { fixture, league, teams, goals } = item
  const d = fixture.date ? new Date(fixture.date) : null
  const dateEvent = d ? d.toISOString().slice(0, 10) : null
  const strTime = d ? d.toTimeString().slice(0, 8) : null
  return {
    idEvent: String(fixture.id),
    strEvent: `${teams.home.name} vs ${teams.away.name}`,
    strEventAlternate: null,
    strSport: 'Soccer',
    idLeague: String(league.id),
    strLeague: league.name,
    strLeagueBadge: league.logo ?? null,
    strSeason: league.season ? `${league.season}-${(league.season + 1) % 100}` : '',
    strHomeTeam: teams.home.name,
    strAwayTeam: teams.away.name,
    intHomeScore: goals.home != null ? String(goals.home) : null,
    intAwayScore: goals.away != null ? String(goals.away) : null,
    intRound: league.round ?? null,
    dateEvent,
    strTime,
    strStatus: fixture.status?.short ?? fixture.status?.long ?? null,
    strTimestamp: fixture.date ?? null,
    idHomeTeam: String(teams.home.id),
    idAwayTeam: String(teams.away.id),
    strHomeTeamBadge: teams.home.logo ?? null,
    strAwayTeamBadge: teams.away.logo ?? null,
    strThumb: null,
    strVenue: null,
    strCountry: null,
  }
}

export const apiSportsFootball = {
  /** Fixtures on a given date (YYYY-MM-DD). */
  async fixturesByDate(date: string, signal?: AbortSignal): Promise<SportsDbEvent[]> {
    const data = await request<import('../types/apiSports').ApiSportsFixturesResponse>(
      `/fixtures?date=${date}`,
      signal,
    )
    return (data.response ?? []).map(mapFixtureToEvent)
  },

  /** Fixtures for a league and season (season year e.g. 2024). */
  async fixturesByLeague(leagueId: string, season: number, signal?: AbortSignal): Promise<SportsDbEvent[]> {
    const data = await request<import('../types/apiSports').ApiSportsFixturesResponse>(
      `/fixtures?league=${leagueId}&season=${season}`,
      signal,
    )
    return (data.response ?? []).map(mapFixtureToEvent)
  },

  /** Single fixture by id. */
  async fixtureById(fixtureId: string, signal?: AbortSignal): Promise<SportsDbEvent | null> {
    const data = await request<import('../types/apiSports').ApiSportsFixturesResponse>(
      `/fixtures?id=${fixtureId}`,
      signal,
    )
    const item = data.response?.[0]
    return item ? mapFixtureToEvent(item) : null
  },
}
