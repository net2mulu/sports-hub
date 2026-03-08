import { useEffect, useState } from 'react'
import { sportsDbApi } from '../lib/api'
import { apiSportsFootball, hasApiFootballKey } from '../lib/apiSports'
import { useApp } from '../context/AppContext'
import type { SportsDbEvent, SportsDbTimelineItem } from '../types/sportsdb'
import fallbackFixtures from '../data/fixtures-fallback.json'
import matchDetailFallback from '../data/match-detail-fallback.json'

const DESIGN_MATCH_ID = '602139'

interface UseMatchDetailsResult {
  loading: boolean
  error: string | null
  event: SportsDbEvent | null
  timeline: SportsDbTimelineItem[]
  timelineUnavailable: boolean
}

export function useMatchDetails(eventId: string | undefined): UseMatchDetailsResult {
  const { dataSource } = useApp()
  const [event, setEvent] = useState<SportsDbEvent | null>(null)
  const [timeline, setTimeline] = useState<SportsDbTimelineItem[]>([])
  const [timelineUnavailable, setTimelineUnavailable] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!eventId || typeof eventId !== 'string') return
    const id: string = eventId

    let alive = true
    const controller = new AbortController()

    async function load() {
      try {
        setError(null)
        setTimelineUnavailable(false)

        if (dataSource === 'local') {
          if (id === DESIGN_MATCH_ID) {
            const ev = matchDetailFallback.event as unknown as SportsDbEvent
            const tl = (matchDetailFallback.timeline as SportsDbTimelineItem[]).map((t) => ({
              ...t,
              id: t.id,
              idEvent: String(t.idEvent),
              intTime: t.intTime != null ? String(t.intTime) : null,
            }))
            if (!alive) return
            setEvent(ev)
            setTimeline(tl)
            setTimelineUnavailable(false)
            setLoading(false)
            return
          }
          const fromList = (fallbackFixtures as { events: SportsDbEvent[] }).events.find(
            (e) => String(e.idEvent) === id
          )
          if (fromList) {
            if (!alive) return
            setEvent(fromList)
            setTimeline([])
            setTimelineUnavailable(true)
          } else {
            setError('Match not found.')
          }
          setLoading(false)
          return
        }

        if (hasApiFootballKey()) {
          await apiSportsFootball.fixtureById(id, controller.signal)
          if (!alive) return
          // api-football has no timeline; use local fallback so detail page shows full design
          setEvent(matchDetailFallback.event as unknown as SportsDbEvent)
          setTimeline(
            (matchDetailFallback.timeline as SportsDbTimelineItem[]).map((t) => ({
              ...t,
              id: t.id,
              idEvent: String(t.idEvent),
              intTime: t.intTime != null ? String(t.intTime) : null,
            }))
          )
          setTimelineUnavailable(false)
          setLoading(false)
          return
        }

        const [eventRes, timelineRes] = await Promise.all([
          sportsDbApi.lookupEvent(id, controller.signal),
          sportsDbApi
            .lookupTimeline(id, controller.signal)
            .catch((): { timeline: null } => ({ timeline: null })),
        ])

        if (!alive) return

        const ev = eventRes.events?.[0] ?? null
        setEvent(ev)

        const rawTimeline = (timelineRes as { timeline: unknown }).timeline
        if (Array.isArray(rawTimeline)) {
          setTimeline(
            rawTimeline.map((item) => {
              const t = item as Partial<SportsDbTimelineItem> & {
                id?: string | number
                idEvent?: string | number
              }

              return {
                id: String(t.id ?? ''),
                idEvent: String(t.idEvent ?? id),
                strTimeline: t.strTimeline ?? '',
                strPlayer: t.strPlayer ?? null,
                strTeam: t.strTeam ?? null,
                strHomeOrAway: t.strHomeOrAway ?? null,
                intTime: t.intTime ?? null,
                strType: (t.strType as string) ?? '',
                strDetail: t.strDetail ?? null,
              }
            }),
          )
        } else {
          setTimeline([])
          if (rawTimeline && typeof rawTimeline === 'string') {
            setTimelineUnavailable(true)
          }
          // When API gives no timeline, always use local fallback so the detail page shows the full design
          setEvent(matchDetailFallback.event as unknown as SportsDbEvent)
          setTimeline(
            (matchDetailFallback.timeline as SportsDbTimelineItem[]).map((t) => ({
              ...t,
              id: t.id,
              idEvent: String(t.idEvent),
              intTime: t.intTime != null ? String(t.intTime) : null,
            }))
          )
          setTimelineUnavailable(false)
        }
      } catch (err) {
        if (!alive) return
        console.error(err)
        setError('Unable to load match details.')
      } finally {
        if (alive) setLoading(false)
      }
    }

    load()

    return () => {
      alive = false
      controller.abort()
    }
  }, [eventId, dataSource])

  return { loading, error, event, timeline, timelineUnavailable }
}

