import { useEffect, useMemo, useState } from 'react'
import {
  FEATURED_LEAGUES,
  FEATURED_LEAGUES_API_SPORTS,
  POLLING_INTERVAL_MS,
  currentSeasonYear,
} from '../constants/api'
import fallbackFixtures from '../data/fixtures-fallback.json'
import { sportsDbApi } from '../lib/api'
import { apiSportsFootball, hasApiFootballKey } from '../lib/apiSports'
import type { SportsDbEvent } from '../types/sportsdb'

export interface LeagueGroup {
  leagueName: string
  leagueBadge: string | null
  events: SportsDbEvent[]
}

interface UseLeagueMatchesResult {
  loading: boolean
  error: string | null
  leagues: LeagueGroup[]
  allCount: number
  liveCount: number
}

type LeagueConfig = readonly { id: string; label: string; priority: number }[]

/** Priority for sorting: Champions League, Premier League, then others. */
function leagueSortPriority(leagueName: string): number {
  const n = (leagueName || '').toLowerCase()
  if (n.includes('champions league')) return 0
  if (n.includes('premier league')) return 1
  return 2
}

/** Build league groups from all events in the map; order by priority then name. */
function toOrderedLeaguesFromData(eventsByLeagueId: Map<string, SportsDbEvent[]>): LeagueGroup[] {
  const groups: LeagueGroup[] = []
  for (const [id, evs] of eventsByLeagueId) {
    const first = evs[0]
    groups.push({
      leagueName: first?.strLeague ?? `League ${id}`,
      leagueBadge: first?.strLeagueBadge ?? null,
      events: evs,
    })
  }
  groups.sort((a, b) => {
    const pa = leagueSortPriority(a.leagueName)
    const pb = leagueSortPriority(b.leagueName)
    if (pa !== pb) return pa - pb
    return a.leagueName.localeCompare(b.leagueName)
  })
  return groups
}

/** Build UI-ordered league list from fixed config (only these leagues, with empty sections). */
function toOrderedLeagues(
  eventsByLeagueId: Map<string, SportsDbEvent[]>,
  leagues: LeagueConfig = FEATURED_LEAGUES,
): LeagueGroup[] {
  return leagues.map((league) => {
    const events = eventsByLeagueId.get(league.id) ?? []
    const first = events[0]
    return {
      leagueName: league.label,
      leagueBadge: first?.strLeagueBadge ?? null,
      events,
    }
  })
}

function sortEvents(evs: SportsDbEvent[]): SportsDbEvent[] {
  return [...evs].sort((a, b) => {
    // Check if matches are live/half-time (should appear first)
    const aLive = (a.strStatus || '').toLowerCase().includes('live') || 
                  (a.strStatus || '').toLowerCase().includes('play') || 
                  (a.strStatus || '').toLowerCase().includes('half')
    const bLive = (b.strStatus || '').toLowerCase().includes('live') || 
                  (b.strStatus || '').toLowerCase().includes('play') || 
                  (b.strStatus || '').toLowerCase().includes('half')
    
    // Live matches first
    if (aLive !== bLive) return aLive ? -1 : 1
    
    // Then check finished matches
    const aFin = (a.strStatus || '').toLowerCase().includes('finished')
    const bFin = (b.strStatus || '').toLowerCase().includes('finished')
    if (aFin !== bFin) return aFin ? -1 : 1
    
    const aDate = a.dateEvent || ''
    const bDate = b.dateEvent || ''
    if (aDate !== bDate) return aDate > bDate ? -1 : 1
    return (a.strTime || '').localeCompare(b.strTime || '')
  })
}

/** Build league groups from event list (by league, sorted, then ordered for UI). */
function buildLeagueGroups(
  allEvents: SportsDbEvent[],
  useApiSports: boolean,
): LeagueGroup[] {
  const byLeagueId = new Map<string, SportsDbEvent[]>()
  for (const e of allEvents) {
    const id = e.idLeague || 'other'
    if (!byLeagueId.has(id)) byLeagueId.set(id, [])
    byLeagueId.get(id)!.push(e)
  }
  const sortedByLeague = new Map<string, SportsDbEvent[]>()
  for (const [id, evs] of byLeagueId) {
    sortedByLeague.set(id, sortEvents(evs))
  }
  return useApiSports
    ? toOrderedLeaguesFromData(sortedByLeague)
    : toOrderedLeagues(sortedByLeague, FEATURED_LEAGUES)
}

interface UseLeagueMatchesOptions {
  /** Date in YYYY-MM-DD for Schedule Day API (eventsday.php). */
  date: string
  /** League ID to show only one league; null = all featured leagues. */
  leagueId: string | null
  /** When true, skip API and use local fallback JSON only (no network). */
  forceLocalData?: boolean
}

export function useLeagueMatches(options: UseLeagueMatchesOptions): UseLeagueMatchesResult {
  const { date, leagueId, forceLocalData = false } = options
  const [leagues, setLeagues] = useState<LeagueGroup[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const useApiSports = hasApiFootballKey()
  const leaguesToFetch = useMemo(() => {
    const list = useApiSports ? FEATURED_LEAGUES_API_SPORTS : FEATURED_LEAGUES
    if (leagueId) {
      const found = list.find((l) => l.id === leagueId)
      return found ? [found] : list
    }
    return [...list]
  }, [leagueId, useApiSports])

  useEffect(() => {
    let alive = true
    const controller = new AbortController()

    async function loadOnce() {
      try {
        setError(null)

        if (forceLocalData) {
          const fallbackEvents = (fallbackFixtures as { events: SportsDbEvent[] }).events ?? []
          if (!alive) return
          if (fallbackEvents.length > 0) {
            setLeagues(buildLeagueGroups(fallbackEvents, false))
            setError(null)
          } else {
            setLeagues([])
            setError('No local data available.')
          }
          setLoading(false)
          return
        }

        let allEvents: SportsDbEvent[] = []

        if (useApiSports) {
          const byDate = await apiSportsFootball.fixturesByDate(date, controller.signal)
          const forOurLeagues = byDate.filter((e) =>
            FEATURED_LEAGUES_API_SPORTS.some((l) => l.id === e.idLeague),
          )
          if (leagueId) {
            allEvents = forOurLeagues.filter((e) => e.idLeague === leagueId)
          } else {
            allEvents = forOurLeagues
          }
          if (allEvents.length === 0) {
            const season = currentSeasonYear()
            const results = await Promise.all(
              leaguesToFetch.map((league) =>
                apiSportsFootball.fixturesByLeague(league.id, season, controller.signal),
              ),
            )
            const merged = results.flat()
            const forDate = merged.filter((e) => e.dateEvent === date)
            allEvents = forDate.length > 0 ? forDate : merged
          }
        } else {
          // TheSportsDB: fetch next + past events for each featured league (eventsnextleague / eventspastleague)
          const results = await Promise.all(
            leaguesToFetch.flatMap((league) => [
              sportsDbApi.nextEventsForLeague(league.id, controller.signal),
              sportsDbApi.pastEventsForLeague(league.id, controller.signal),
            ]),
          )
          const merged = results.flatMap((r) => r.events ?? [])
          const forDate = merged.filter((e) => e.dateEvent === date)
          allEvents = forDate.length > 0 ? forDate : merged
        }

        if (!alive) return

        setLeagues(buildLeagueGroups(allEvents, useApiSports))
      } catch (err) {
        if (!alive) return
        console.error(err)
        const fallbackEvents = (fallbackFixtures as { events: SportsDbEvent[] }).events ?? []
        if (fallbackEvents.length > 0) {
          setLeagues(buildLeagueGroups(fallbackEvents, false))
          setError('Showing cached fixtures. Live data unavailable.')
        } else {
          setError('Unable to load fixtures. Please try again.')
        }
      } finally {
        if (alive) setLoading(false)
      }
    }

    loadOnce()
    if (forceLocalData) {
      return () => {
        alive = false
      }
    }
    const intervalId = window.setInterval(loadOnce, POLLING_INTERVAL_MS)

    return () => {
      alive = false
      controller.abort()
      window.clearInterval(intervalId)
    }
  }, [date, leagueId, forceLocalData])

  const allCount = useMemo(() => leagues.reduce((n, g) => n + g.events.length, 0), [leagues])
  const liveCount = useMemo(
    () =>
      leagues.reduce((n, g) => {
        return (
          n +
          g.events.filter((e) => {
            const s = (e.strStatus || '').toLowerCase()
            return s.includes('live') || s.includes('1st') || s.includes('2nd') || s.includes('half')
          }).length
        )
      }, 0),
    [leagues],
  )

  return { loading, error, leagues, allCount, liveCount }
}
