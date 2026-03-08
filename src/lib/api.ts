import { SPORTSDB_BASE_URL } from '../constants/api'

async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const url = `${SPORTSDB_BASE_URL}${path}`
  const res = await fetch(url, { signal })

  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`)
  }

  return (await res.json()) as T
}

export const sportsDbApi = {
  nextEventsForTeam(teamId: string, signal?: AbortSignal) {
    return getJson<import('../types/sportsdb').SportsDbEventResponse>(
      `/eventsnext.php?id=${teamId}`,
      signal,
    )
  },

  nextEventsForLeague(leagueId: string, signal?: AbortSignal) {
    return getJson<import('../types/sportsdb').SportsDbEventResponse>(
      `/eventsnextleague.php?id=${leagueId}`,
      signal,
    )
  },

  pastEventsForLeague(leagueId: string, signal?: AbortSignal) {
    return getJson<import('../types/sportsdb').SportsDbEventResponse>(
      `/eventspastleague.php?id=${leagueId}`,
      signal,
    )
  },

  eventsByDateForLeague(date: string, leagueId: string, signal?: AbortSignal) {
    // Schedule Day: events on date, optional filter by league ID (per TheSportsDB docs)
    return getJson<import('../types/sportsdb').SportsDbEventResponse>(
      `/eventsday.php?d=${date}&l=${leagueId}`,
      signal,
    )
  },

  /** All events on a single day (no league filter). Use for "all leagues" date view. */
  eventsOnDay(date: string, signal?: AbortSignal) {
    return getJson<import('../types/sportsdb').SportsDbEventResponse>(
      `/eventsday.php?d=${date}`,
      signal,
    )
  },

  lookupEvent(eventId: string, signal?: AbortSignal) {
    return getJson<import('../types/sportsdb').SportsDbSingleEventResponse>(
      `/lookupevent.php?id=${eventId}`,
      signal,
    )
  },

  lookupTimeline(eventId: string, signal?: AbortSignal) {
    return getJson<import('../types/sportsdb').SportsDbTimelineResponse>(
      `/lookuptimeline.php?id=${eventId}`,
      signal,
    )
  },
}

