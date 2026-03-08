import { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { useLeagueMatches } from '../hooks/useLeagueMatches'
import { MatchCard } from '../components/matches/MatchCard'
import { Heart, Radio, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'

const DATE_RANGE_DAYS = 4 // days before and after today

function getDateRange() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dates: Date[] = []
  for (let i = -DATE_RANGE_DAYS; i <= DATE_RANGE_DAYS; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() + i)
    dates.push(d)
  }
  return dates
}

/** Mobile: line 1 = "Today" or "WED", line 2 = "1 AUG" */
function formatDateMobile(d: Date, isToday: boolean) {
  const line1 = isToday ? 'Today' : d.toLocaleString('en-GB', { weekday: 'short' }).toUpperCase()
  const line2 = `${d.getDate()} ${d.toLocaleString('en-GB', { month: 'short' }).toUpperCase()}`
  return { line1, line2 }
}

export function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState(() => new Date())
  const { dataSource } = useApp()

  const dateOptions = useMemo(() => getDateRange(), [])

  const apiDate = selectedDate.toISOString().slice(0, 10)
  const { loading, error, leagues, allCount, liveCount } = useLeagueMatches({
    date: apiDate,
    leagueId: null,
    forceLocalData: dataSource === 'local',
  })

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return (
    <div className="max-w-[820px] mx-auto w-full px-4 sm:px-0" style={{ color: 'var(--page-text)' }}>
      {/* Matches header */}
      <h1 className="font-sans font-semibold text-[22px] sm:text-[24px] leading-tight mb-3" style={{ color: 'var(--page-text)' }}>
        Matches
      </h1>

      {/* Date selector: mobile = scrollable strip (Figma), desktop = centered with arrows */}
      {/* Mobile: Calendar row - theme-aware */}
      <div
        className="md:hidden relative overflow-hidden py-4 -mx-4 mb-3"
        style={{ background: 'var(--date-strip-bg)' }}
      >
        <div className="date-strip-scroll flex items-center gap-2 h-[39px] px-4 pr-14 min-w-0">
          {dateOptions.map((d) => {
            const isToday = d.toDateString() === today.toDateString()
            const isSelected = d.toDateString() === selectedDate.toDateString()
            const { line1, line2 } = formatDateMobile(d, isToday)
            return (
              <button
                key={d.getTime()}
                type="button"
                onClick={() => setSelectedDate(d)}
                className="date-strip-item shrink-0 flex flex-col justify-center items-center py-1 px-2 h-[39px] min-w-[51px] font-sans font-normal transition-colors"
                style={{
                  borderRadius: isSelected ? 4 : 8,
                  backgroundColor: isSelected ? 'var(--date-strip-date-bg-selected)' : 'transparent',
                  color: isSelected ? 'var(--date-strip-accent)' : 'var(--date-strip-date-text)',
                }}
              >
                <span className="text-[12px] leading-4 text-center whitespace-nowrap">{line1}</span>
                <span className="text-[10px] leading-[15px] text-center whitespace-nowrap">{line2}</span>
              </button>
            )
          })}
        </div>
        {/* Gradient overlay - fade edges */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{ background: 'var(--date-strip-overlay)' }}
        />
        {/* Calendar button - circular, right */}
        <button
          type="button"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full"
          style={{ background: 'var(--date-strip-calendar-btn-bg)', color: 'var(--date-strip-accent)' }}
          aria-label="Open calendar"
        >
          <CalendarDays className="w-6 h-6" strokeWidth={1.5} />
        </button>
      </div>

      {/* Desktop: centered date with prev/next arrows */}
      <div
        className="hidden md:flex items-center justify-between mb-3 h-[56px] w-full px-4 rounded-md border"
        style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
      >
        <button
          type="button"
          className="flex items-center justify-center w-[34px] h-[34px] rounded-full p-[7px] hover:opacity-80"
          style={{ color: 'var(--page-text)' }}
          aria-label="Previous day"
          onClick={() =>
            setSelectedDate((prev) => new Date(prev.getTime() - 24 * 60 * 60 * 1000))
          }
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center justify-center gap-2 h-10 min-w-[92px]">
          <CalendarDays className="w-6 h-6" style={{ color: 'var(--page-text)' }} aria-hidden />
          <span className="font-sans font-semibold text-[14px] leading-[20px]" style={{ color: 'var(--page-text)' }}>
            {selectedDate.toDateString() === today.toDateString()
              ? 'Today'
              : selectedDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
          </span>
        </div>
        <button
          type="button"
          className="flex items-center justify-center w-[34px] h-[34px] rounded-full p-[7px] hover:opacity-80"
          style={{ color: 'var(--page-text)' }}
          aria-label="Next day"
          onClick={() =>
            setSelectedDate((prev) => new Date(prev.getTime() + 24 * 60 * 60 * 1000))
          }
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Filter tabs - All / Live / Favorites (theme-aware) */}
      <div className="flex items-center gap-2 sm:gap-4 mb-6 h-9 flex-wrap">
        <button
          type="button"
          className="flex items-center gap-2 h-9 px-3 rounded-lg border font-sans font-medium text-[14px] leading-5"
          style={{
            backgroundColor: 'var(--date-strip-accent)',
            borderColor: 'var(--card-border)',
            color: 'var(--filter-all-text)',
            minWidth: '65px',
            height: '36px',
            padding: '8px 12px',
          }}
        >
          <span>All</span>
          <span
            className="flex items-center justify-center w-4 h-4 rounded-xl text-[12px] font-semibold leading-4"
            style={{ backgroundColor: 'var(--filter-badge-bg)', color: 'var(--date-strip-accent)' }}
          >
            {allCount}
          </span>
        </button>
        <button
          type="button"
          className="flex items-center gap-2 h-9 px-3 rounded-lg font-sans font-medium text-[14px] leading-5 border border-transparent"
          style={{ backgroundColor: 'var(--card-bg)', color: 'var(--page-text)', height: '36px', padding: '8px 12px' }}
        >
          <Radio className="w-4 h-4 shrink-0" style={{ color: 'var(--date-strip-accent)' }} />
          <span>Live</span>
          <span
            className="flex items-center justify-center w-4 h-4 rounded-xl text-[12px] font-semibold"
            style={{ backgroundColor: 'var(--filter-badge-bg)', color: 'var(--date-strip-accent)' }}
          >
            {liveCount}
          </span>
        </button>
        <button
          type="button"
          className="flex items-center gap-2 h-9 px-3 rounded-lg font-sans font-medium text-[14px] leading-5 border border-transparent"
          style={{ backgroundColor: 'var(--card-bg)', color: 'var(--page-text)', height: '36px', padding: '8px 12px' }}
        >
          <Heart className="w-4 h-4 fill-current shrink-0" aria-hidden />
          <span>Favorites</span>
          <span
            className="flex items-center justify-center w-4 h-4 rounded-xl text-[12px] font-semibold"
            style={{ backgroundColor: 'var(--filter-badge-bg)', color: 'var(--date-strip-accent)' }}
          >
            2
          </span>
        </button>
      </div>

      {loading && (
        <div
          className="rounded border px-6 py-8 font-sans text-[14px]"
          style={{ borderColor: 'var(--card-border)', backgroundColor: 'var(--card-bg-soft)', color: 'var(--text-muted)' }}
        >
          Loading fixtures…
        </div>
      )}

      {error && !loading && (
        <div className="rounded border border-red-500/40 bg-red-950/30 px-6 py-4 font-sans text-[14px] text-red-200">
          {error}
        </div>
      )}

      {/* League sections - gap 8px between sections */}
      {!loading && !error && (
        <div className="flex flex-col gap-2">
          {leagues.map((group) => (
            <section
              key={group.leagueName}
              className="w-full rounded-lg p-4 flex flex-col gap-2"
              style={{ backgroundColor: 'var(--card-bg)' }}
            >
              {/* Header - gap 16px, height 20px */}
              <header className="flex items-start justify-between w-full h-5 gap-4">
                <h2 className="font-sans font-normal text-[14px] leading-5" style={{ color: 'var(--page-text)' }}>
                  {group.leagueName}
                </h2>
                <span className="text-lg opacity-80 shrink-0" style={{ color: 'var(--page-text)' }} aria-hidden>›</span>
              </header>

              {/* Fixtures container */}
              {group.events.length > 0 ? (
                <div className="flex flex-col">
                  {group.events.map((event, index) => (
                    <MatchCard
                      key={event.idEvent}
                      event={event}
                      isFirst={index === 0}
                    />
                  ))}
                </div>
              ) : (
                <p className="font-sans text-[13px] py-4" style={{ color: 'var(--text-muted)' }}>
                  No fixtures on this date.
                </p>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
