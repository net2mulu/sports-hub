import { useParams, Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { useState } from 'react'
import { useMatchDetails } from '../hooks/useMatchDetails'
import { Timeline } from '../components/match/Timeline'
import { ROUTES } from '../constants/api'

const TABS = [
  { id: 'details', label: 'Details' },
  { id: 'odds', label: 'Odds' },
  { id: 'lineups', label: 'Lineups' },
  { id: 'events', label: 'Events' },
  { id: 'stats', label: 'Stats' },
  { id: 'standings', label: 'Standings' },
] as const

export function MatchDetailsPage() {
  const { eventId } = useParams<{ eventId: string }>()
  const { event, loading, error, timeline, timelineUnavailable } =
    useMatchDetails(eventId)

  if (loading) {
    return (
      <div className="max-w-[820px] mx-auto">
        <div
          className="rounded-lg border px-4 py-8 text-[14px]"
          style={{
            borderColor: 'var(--card-border)',
            backgroundColor: 'var(--card-bg-soft)',
            color: 'var(--text-muted)',
          }}
        >
          Loading match details…
        </div>
      </div>
    )
  }

  if (error || !event) {
    return (
      <div className="max-w-[820px] mx-auto space-y-4">
        <Link
          to={ROUTES.home}
          className="inline-flex items-center gap-1 text-[14px] hover:opacity-80"
          style={{ color: 'var(--page-text)' }}
        >
          <ChevronLeft className="w-5 h-5" /> Back to matches
        </Link>
        <div
          className="rounded-lg border px-4 py-4 text-[14px]"
          style={{
            borderColor: 'var(--card-border)',
            backgroundColor: 'var(--card-bg-soft)',
            color: 'var(--text-muted)',
          }}
        >
          {error ?? 'Match not found.'}
        </div>
      </div>
    )
  }

  const homeScore = event.intHomeScore ?? '0'
  const awayScore = event.intAwayScore ?? '0'
  const leagueName = event.strLeague ?? 'League'
  const dateLabel = event.dateEvent
    ? formatMatchDate(event.dateEvent)
    : '—'
  const statusLabel = getStatusLabel(event.strStatus)
  const homeBadge = event.strHomeTeamBadge || event.strLeagueBadge || null
  const awayBadge = event.strAwayTeamBadge || event.strLeagueBadge || null
  const homeYellows = event.yellowCardHome ?? 0
  const awayYellows = event.yellowCardAway ?? 0
  const homeReds = event.redCardHome ? 1 : 0
  const awayReds = event.redCardAway ? 1 : 0

  return (
    <div
      className="mx-auto w-full flex flex-col gap-4"
      style={{ maxWidth: 707, color: 'var(--page-text)' }}
    >
      {/* ========== DETAIL HEADER — same width as events (707px) ========== */}
      <section
        className="flex flex-col overflow-hidden rounded-lg mx-auto w-full"
        style={{ background: 'var(--card-bg)', paddingTop: 8 }}
      >
        {/* 1. Top nav: back arrow + league name */}
        <div
          className="flex flex-row items-center gap-4 px-4 py-2 w-full"
          style={{ minHeight: 40 }}
        >
          <Link
            to={ROUTES.home}
            className="flex items-center justify-center w-6 h-6 rounded-full hover:opacity-80"
            style={{ color: 'var(--detail-header-text)' }}
            aria-label="Back"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.5} />
          </Link>
          <span
            style={{
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: 16,
              lineHeight: '20px',
              color: 'var(--detail-header-text)',
            }}
          >
            {leagueName}
          </span>
        </div>

        {/* 2. Match info: Team (logo + card badges + name) | Center (date, score, status) | Team */}
        <div
          className="flex flex-row items-center justify-between px-4 w-full"
          style={{ paddingBottom: 16 }}
        >
          {/* Home team: logo with card badges top-right, name below */}
          <div className="flex flex-1 flex-col items-center justify-center min-w-0">
            <div className="relative flex justify-center items-center">
              <div className="flex justify-center items-center w-[42px] h-[42px] rounded-full overflow-hidden shrink-0" style={{ background: 'var(--detail-badge-bg)' }}>
                <TeamBadge
                  src={homeBadge}
                  name={event.strHomeTeam}
                />
              </div>
              {/* Card badges: shifted toward center (between logo and score), not covering crest */}
              {(homeYellows > 0 || homeReds > 0) && (
                <div className="absolute top-0 flex flex-row items-center gap-1" style={{ right: -36 }}>
                  {homeReds > 0 && (
                    <div
                      className="flex items-center justify-center shrink-0 rounded-sm"
                      style={{ width: 18, height: 20, background: '#EE5E52', fontFamily: 'Inter', fontWeight: 600, fontSize: 12, lineHeight: 1, color: '#FFFFFF' }}
                    >
                      {homeReds}
                    </div>
                  )}
                  {homeYellows > 0 && (
                    <div
                      className="flex items-center justify-center shrink-0 rounded-sm"
                      style={{ width: 18, height: 20, background: '#E7D93F', fontFamily: 'Inter', fontWeight: 600, fontSize: 12, lineHeight: 1, color: '#FFFFFF' }}
                    >
                      {homeYellows}
                    </div>
                  )}
                </div>
              )}
            </div>
            <span
              className="mt-1 text-center truncate w-full"
              style={{ fontFamily: 'Inter', fontWeight: 400, fontSize: 16, lineHeight: '20px', color: 'var(--detail-header-text)' }}
            >
              {event.strHomeTeam}
            </span>
          </div>

          {/* Center: date, then score, then Finished status pill directly below (per reference) */}
          <div className="flex flex-col items-center justify-center shrink-0 px-4 gap-1.5">
            <span
              style={{ fontFamily: 'Inter', fontWeight: 400, fontSize: 12, lineHeight: '16px', color: 'var(--detail-muted)' }}
            >
              {dateLabel}
            </span>
            <span
              style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 28, lineHeight: '32px', color: 'var(--detail-header-text)' }}
            >
              {homeScore} - {awayScore}
            </span>
            {statusLabel && (
              <span
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: 11,
                  lineHeight: '15px',
                  color: '#FFFFFF',
                  background: '#EE5E52',
                  padding: '4px 10px',
                  borderRadius: 6,
                }}
              >
                {statusLabel}
              </span>
            )}
          </div>

          {/* Away team */}
          <div className="flex flex-1 flex-col items-center justify-center min-w-0">
            <div className="relative flex justify-center items-center">
              <div className="flex justify-center items-center w-[42px] h-[42px] rounded-full overflow-hidden shrink-0" style={{ background: 'var(--detail-badge-bg)' }}>
                <TeamBadge
                  src={awayBadge}
                  name={event.strAwayTeam}
                />
              </div>
              {/* Away team: cards shifted toward center (between score and logo), not covering crest */}
              {(awayYellows > 0 || awayReds > 0) && (
                <div className="absolute top-0 flex flex-row items-center gap-1" style={{ left: -36 }}>
                  {awayReds > 0 && (
                    <div
                      className="flex items-center justify-center shrink-0 rounded-sm"
                      style={{ width: 18, height: 20, background: '#EE5E52', fontFamily: 'Inter', fontWeight: 600, fontSize: 12, lineHeight: 1, color: '#FFFFFF' }}
                    >
                      {awayReds}
                    </div>
                  )}
                  {awayYellows > 0 && (
                    <div
                      className="flex items-center justify-center shrink-0 rounded-sm"
                      style={{ width: 18, height: 20, background: '#E7D93F', fontFamily: 'Inter', fontWeight: 600, fontSize: 12, lineHeight: 1, color: '#FFFFFF' }}
                    >
                      {awayYellows}
                    </div>
                  )}
                </div>
              )}
            </div>
            <span
              className="mt-1 text-center truncate w-full"
              style={{ fontFamily: 'Inter', fontWeight: 400, fontSize: 16, lineHeight: '20px', color: 'var(--detail-header-text)' }}
            >
              {event.strAwayTeam}
            </span>
          </div>
        </div>

        {/* 3. Tabs */}
        <nav
          className="flex flex-row justify-center items-end px-4 w-full border-b"
          style={{ height: 39, borderColor: 'var(--card-border)', gap: 16 }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="flex flex-col justify-center items-center py-2 border-b-2 shrink-0 transition-colors bg-transparent cursor-pointer"
              style={{
                paddingLeft: 8,
                paddingRight: 8,
                height: 36,
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: 14,
                lineHeight: '20px',
                color: tab.id === 'events' ? 'var(--detail-header-text)' : 'var(--text-muted)',
                borderBottomWidth: tab.id === 'events' ? 2 : 0,
                borderBottomColor: tab.id === 'events' ? 'var(--date-strip-accent)' : 'transparent',
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </section>

      {/* Community section (Events): same width as header — 707px, padding 16px, gap 16px, border-radius 8px */}
      <Timeline
        event={event}
        items={timeline}
        unavailable={timelineUnavailable}
      />
    </div>
  )
}

function TeamBadge({ src, name }: { src: string | null; name: string | null }) {
  const [broken, setBroken] = useState(false)
  const initials = name?.slice(0, 2).toUpperCase() ?? '—'

  if (!src || broken) {
    return (
      <span
        style={{
          fontFamily: 'Inter',
          fontWeight: 500,
          fontSize: 10,
          color: 'var(--text-muted)',
        }}
      >
        {initials}
      </span>
    )
  }

  return (
    <img
      src={src}
      alt=""
      className="w-full h-full object-contain"
      loading="lazy"
      onError={() => setBroken(true)}
    />
  )
}

function formatMatchDate(dateStr: string): string {
  try {
    const d = new Date(dateStr + 'T12:00:00')
    const day = d.getDate()
    const month = d.toLocaleString('en-GB', { month: 'short' }).toUpperCase()
    return `${day} ${month}`
  } catch {
    return dateStr
  }
}

function getStatusLabel(raw: string | null): string {
  if (!raw) return 'Not Started'
  const v = raw.toLowerCase()
  if (v.includes('finished')) return 'Finished'
  if (v.includes('postponed')) return 'Postponed'
  if (v.includes('half')) return 'Half Time'
  if (v.includes('live') || v.includes('play') || v.includes('1st') || v.includes('2nd')) return 'Live'
  return raw
}
