/** API-Sports Football v3 response shapes (https://api-sports.io/documentation/football/v3) */

export interface ApiSportsFixture {
  id: number
  date: string
  status: { short: string; long: string }
  timestamp: number
}

export interface ApiSportsLeague {
  id: number
  name: string
  logo: string
  round?: string
  season?: number
}

export interface ApiSportsTeam {
  id: number
  name: string
  logo: string
}

export interface ApiSportsGoals {
  home: number | null
  away: number | null
}

export interface ApiSportsFixtureResponseItem {
  fixture: ApiSportsFixture
  league: ApiSportsLeague
  teams: { home: ApiSportsTeam; away: ApiSportsTeam }
  goals: ApiSportsGoals
}

export interface ApiSportsFixturesResponse {
  get: string
  parameters: Record<string, string | number>
  errors: Record<string, unknown>
  results: number
  response: ApiSportsFixtureResponseItem[]
}
