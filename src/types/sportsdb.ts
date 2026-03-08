export interface SportsDbEvent {
  idEvent: string
  strEvent: string
  strEventAlternate: string | null
  strSport: string
  idLeague: string
  strLeague: string
  strLeagueBadge?: string | null
  strSeason: string
  strHomeTeam: string
  strAwayTeam: string
  intHomeScore: string | null
  intAwayScore: string | null
  intRound?: string | null
  dateEvent: string | null
  strTime: string | null
  strStatus: string | null
  strTimestamp: string | null
  idHomeTeam: string
  idAwayTeam: string
  strHomeTeamBadge: string | null
  strAwayTeamBadge: string | null
  strThumb: string | null
  strVenue: string | null
  strCountry: string | null
  /** Optional: show red card icon next to home team (for finished matches). */
  redCardHome?: boolean
  /** Optional: show red card icon next to away team (for finished matches). */
  redCardAway?: boolean
  /** Optional: yellow card count for home team (for detail header badges). */
  yellowCardHome?: number
  /** Optional: yellow card count for away team (for detail header badges). */
  yellowCardAway?: number
}

export interface SportsDbEventResponse {
  events: SportsDbEvent[] | null
}

export interface SportsDbSingleEventResponse {
  events: SportsDbEvent[] | null
}

export interface SportsDbTimelineItem {
  id: string
  idEvent: string
  strTimeline: string
  strPlayer: string | null
  strTeam: string | null
  strHomeOrAway: 'home' | 'away' | null
  intTime: string | null
  strType: 'goal' | 'card' | 'substitution' | string
  strDetail: string | null
}

export interface SportsDbTimelineResponse {
  timeline: SportsDbTimelineItem[] | string | null
}

