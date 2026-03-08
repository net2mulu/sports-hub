import type { SportsDbEvent, SportsDbTimelineItem } from '../../types/sportsdb'
import { ArrowUp, ArrowDown, Circle, Flag, User } from 'lucide-react'

interface TimelineProps {
  event: SportsDbEvent
  items: SportsDbTimelineItem[]
  unavailable: boolean
}

const PILL_GOAL = {
  background: 'var(--date-strip-accent)',
  border: '0.5px solid var(--card-border)',
  color: '#000000',
  fontSize: 11,
  lineHeight: '15px',
}
const PILL_RED_CARD = {
  background: '#EE5E52',
  color: '#FFFFFF',
  fontSize: 11,
  lineHeight: '15px',
}
const PILL_DEFAULT = {
  background: 'var(--timeline-pill-bg)',
  color: 'var(--timeline-pill-text)',
  fontSize: 11,
  lineHeight: '15px',
}

function parseTime(s: string | null): number {
  if (s == null) return 0
  const str = String(s)
  const plus = str.indexOf('+')
  if (plus >= 0) {
    const base = parseInt(str.slice(0, plus), 10) || 0
    const add = parseInt(str.slice(plus + 1), 10) || 0
    return base + add
  }
  return parseInt(str, 10) || 0
}

export function Timeline({ event, items, unavailable }: TimelineProps) {
  const homeScore = event.intHomeScore ?? '0'
  const awayScore = event.intAwayScore ?? '0'
  const fulltimeLabel = `Fulltime ${homeScore}-${awayScore}`
  const koTime = event.strTime ? event.strTime.slice(0, 5) : '13:00'

  const sortedItems = [...items].sort((a, b) => {
    const ta = a.intTime ? parseInt(String(a.intTime), 10) : 0
    const tb = b.intTime ? parseInt(String(b.intTime), 10) : 0
    return ta - tb
  })

  return (
    <section
      className="flex flex-col mx-auto w-full box-border"
      style={{
        maxWidth: 707,
        width: '100%',
        background: 'var(--card-bg)',
        padding: 16,
        gap: 16,
        borderRadius: 8,
        alignItems: 'flex-start',
      }}
    >
      {/* Header: 675px content, height 20px, gap 4px — Figma Community/Header */}
      <div
        className="flex flex-row items-center w-full"
        style={{
          maxWidth: 675,
          justifyContent: 'space-between',
          padding: 0,
          gap: 4,
          height: 20,
        }}
      >
        <h2
          style={{
            fontFamily: 'Inter',
            fontWeight: 500,
            fontSize: 14,
            lineHeight: '20px',
            color: 'var(--detail-header-text)',
          }}
        >
          Events
        </h2>
        <span
          style={{
            fontFamily: 'Inter',
            fontWeight: 400,
            fontSize: 12,
            lineHeight: '16px',
            color: 'var(--detail-muted)',
          }}
        >
          {fulltimeLabel}
        </span>
      </div>

      {/* Detail: flex column, gap 16px, width 675px — Figma Detail */}
      <div
        className="flex flex-col w-full"
        style={{
          maxWidth: 675,
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: 0,
          gap: 16,
        }}
      >
        {!unavailable && sortedItems.length === 0 && (
        <div
          className="rounded-lg border border-dashed px-4 py-6 text-center"
          style={{
            borderColor: 'var(--card-border)',
            fontFamily: 'Inter',
            fontSize: 13,
            lineHeight: '16px',
            color: 'var(--text-muted)',
          }}
        >
          No events have been recorded for this match yet.
        </div>
        )}

      {unavailable && sortedItems.length === 0 && (
        <div
          className="rounded-lg border border-dashed px-4 py-6 text-center"
          style={{
            borderColor: 'var(--card-border)',
            fontFamily: 'Inter',
            fontSize: 13,
            lineHeight: '16px',
            color: 'var(--text-muted)',
          }}
        >
          Detailed event timeline is not available for this match.
        </div>
      )}

      {sortedItems.length > 0 && (
        <div className="flex flex-col w-full" style={{ maxWidth: 675, padding: 0, gap: 8 }}>
          <EventDivider label="Fulltime" score={`${homeScore}-${awayScore}`} />

          {/* Build order: second half (desc) → Halftime → first half (desc) → Kick Off at bottom */}
          {(() => {
            const firstHalf = sortedItems.filter((i) => {
              const t = parseTime(i.intTime)
              return t <= 45
            })
            const secondHalf = sortedItems.filter((i) => {
              const t = parseTime(i.intTime)
              return t > 45
            })
            const secondDesc = [...secondHalf].sort(
              (a, b) => parseTime(b.intTime) - parseTime(a.intTime)
            )
            const firstDesc = [...firstHalf].sort(
              (a, b) => parseTime(b.intTime) - parseTime(a.intTime)
            )
            return (
              <>
                {secondDesc.map((item) => (
                  <TimelineEventRow key={item.id} item={item} />
                ))}
                {secondHalf.length > 0 && firstHalf.length > 0 && (
                  <EventDivider label="Halftime" score="1-0" />
                )}
                {firstDesc.map((item) => (
                  <TimelineEventRow key={item.id} item={item} />
                ))}
                <EventDivider label={`Kick Off -${koTime}`} score={null} />
              </>
            )
          })()}
        </div>
      )}
      </div>
    </section>
  )
}

function EventDivider({
  label,
  score,
}: {
  label: string
  score: string | null
}) {
  return (
    <div
      className="flex flex-row justify-center items-center w-full"
      style={{
        height: 16,
        padding: 0,
        gap: 10,
        background: 'var(--card-bg)',
      }}
    >
      <div
        className="flex-1 h-0 min-w-0"
        style={{ border: '1px solid var(--card-border)' }}
      />
      <div className="flex flex-row justify-center items-center shrink-0" style={{ gap: 10 }}>
        <span
          style={{
            fontFamily: 'Inter',
            fontWeight: 400,
            fontSize: 12,
            lineHeight: '16px',
            color: 'var(--detail-muted)',
          }}
        >
          {label}
        </span>
        {score != null && (
          <span
            style={{
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: 12,
              lineHeight: '16px',
              color: 'var(--detail-muted)',
            }}
          >
            {score}
          </span>
        )}
      </div>
      <div
        className="flex-1 h-0 min-w-0"
        style={{ border: '1px solid var(--card-border)' }}
      />
    </div>
  )
}

function TimelineEventRow({ item }: { item: SportsDbTimelineItem }) {
  const type = (item.strType || '').toLowerCase()
  const timeline = (item.strTimeline || '').toLowerCase()
  const isGoal = type.includes('goal')
  const timeRaw = item.intTime != null ? String(item.intTime) : '–'
  const time = isGoal ? timeRaw : (timeRaw === '–' ? '–' : `${timeRaw}'`)
  const isSub = type.includes('sub')
  const isCard = type.includes('card') || type.includes('yellow') || type.includes('red')
  const isRedCard = type.includes('red') || (item.strDetail || '').toLowerCase().includes('sent off')
  const isCorner = type.includes('corner') || timeline.includes('corner')
  const isInjury = type.includes('injury') || timeline.includes('injury')
  const isOffThePost = type.includes('off the post') || timeline.includes('off the post')
  const isHome = item.strHomeOrAway === 'home'

  const timePillStyle = isGoal ? PILL_GOAL : isRedCard ? PILL_RED_CARD : PILL_DEFAULT

  /* Match reference: short horizontal gray line from icon to minute oval, gap 4px */
  return (
    <div
      className="flex flex-row items-center w-full"
      style={{
        maxWidth: 675,
        height: 32,
        padding: 0,
        gap: 4,
        background: 'var(--card-bg)',
      }}
    >
      {/* Home column — content + short line only when there is a player on this side */}
      <div
        className="flex flex-1 flex-row justify-end items-center min-w-0"
        style={{ maxWidth: 309.5, padding: 0, gap: 4 }}
      >
        {isHome ? (
          <div className="flex flex-row items-center gap-2.5">
            <EventDetailContent item={item} isGoal={isGoal} isSub={isSub} isCard={isCard} isRedCard={isRedCard} isCorner={isCorner} isInjury={isInjury} isOffThePost={isOffThePost} align="right" />
            <ShortConnector />
          </div>
        ) : null}
      </div>

      {/* Time pill (minute oval) */}
      <div
        className="flex flex-row justify-center items-center shrink-0 rounded-full"
        style={{
          width: 48,
          height: 19,
          padding: '2px 8px',
          boxSizing: 'border-box',
          ...timePillStyle,
        }}
      >
        <span style={{ fontFamily: 'Inter', fontWeight: 400, fontSize: 11, lineHeight: '15px', color: timePillStyle.color }}>
          {time}
        </span>
      </div>

      {/* Away column — short line + content only when there is a player on this side */}
      <div
        className="flex flex-1 flex-row justify-start items-center min-w-0"
        style={{ maxWidth: 309.5, padding: 0, gap: 4 }}
      >
        {!isHome ? (
          <>
            <ShortConnector />
            <EventDetailContent item={item} isGoal={isGoal} isSub={isSub} isCard={isCard} isRedCard={isRedCard} isCorner={isCorner} isInjury={isInjury} isOffThePost={isOffThePost} align="left" />
          </>
        ) : null}
      </div>
    </div>
  )
}

function ShortConnector() {
  return (
    <div
      className="shrink-0 h-full flex items-center justify-center"
      style={{ width: 16 }}
      aria-hidden
    >
      <div
        style={{
          width: 16,
          height: 0,
          borderTop: '1px solid var(--timeline-divider)',
        }}
      />
    </div>
  )
}

function EventDetailContent({
  item,
  isGoal,
  isSub,
  isCard,
  isRedCard,
  isCorner,
  isInjury,
  isOffThePost,
  align,
}: {
  item: SportsDbTimelineItem
  isGoal: boolean
  isSub: boolean
  isCard: boolean
  isRedCard: boolean
  isCorner: boolean
  isInjury: boolean
  isOffThePost: boolean
  align: 'left' | 'right'
}) {
  const textAlign = align === 'right' ? 'text-right' : 'text-left'
  const flexAlign = align === 'right' ? 'items-end' : 'items-start'
  const textStyle = {
    fontFamily: 'Inter' as const,
    fontWeight: 400,
    fontSize: 12,
    lineHeight: '16px' as const,
  }
  const primaryColor = 'var(--detail-header-text)'
  const secondaryColor = 'var(--text-muted)'

  if (isGoal) {
    return (
      <div className={`flex flex-row items-center gap-2.5 ${align === 'right' ? 'flex-row-reverse' : ''}`}>
        <div className="flex flex-col min-w-0" style={{ maxWidth: 64 }}>
          <span className={`truncate block ${textAlign}`} style={{ ...textStyle, color: primaryColor }}>
            {item.strPlayer || '–'}
          </span>
          {item.strDetail && (
            <span className={`truncate block ${textAlign}`} style={{ ...textStyle, color: secondaryColor }}>
              {item.strDetail}
            </span>
          )}
        </div>
        <div className="shrink-0 flex items-center justify-center" style={{ width: 12, height: 12 }}>
          <SoccerBallIcon />
        </div>
      </div>
    )
  }

  if (isSub) {
    return (
      <div className={`flex flex-row items-center gap-2.5 ${align === 'right' ? 'flex-row-reverse' : ''}`}>
        <div className={`flex flex-col ${flexAlign} min-w-0`} style={{ maxWidth: 59 }}>
          <span className={`truncate ${textAlign}`} style={{ ...textStyle, color: primaryColor }}>
            {item.strPlayer || '–'}
          </span>
          <span className={`truncate ${textAlign}`} style={{ ...textStyle, color: secondaryColor }}>
            {item.strDetail || '–'}
          </span>
        </div>
        {/* Figma: ArrowUp green #5CB176 (in), ArrowDown red #EE5E52 (out) */}
        <div className="flex flex-col justify-center items-center shrink-0" style={{ width: 12, height: 12 }}>
          <ArrowUp className="w-3 h-3 text-[#5CB176]" strokeWidth={2} />
          <ArrowDown className="w-3 h-3 text-[#EE5E52]" strokeWidth={2} style={{ marginTop: -2 }} />
        </div>
      </div>
    )
  }

  if (isCard) {
    const sentOff = isRedCard && (item.strDetail || '').toLowerCase().includes('sent off')
    return (
      <div className={`flex flex-row items-center gap-2.5 ${align === 'right' ? 'flex-row-reverse' : ''}`}>
        <div className="flex flex-col min-w-0" style={{ maxWidth: 64 }}>
          <span className={`truncate block ${textAlign}`} style={{ ...textStyle, color: primaryColor }}>
            {item.strPlayer || '–'}
          </span>
          {sentOff && (
            <span className={`truncate block ${textAlign}`} style={{ ...textStyle, color: secondaryColor }}>
              Sent Off
            </span>
          )}
        </div>
        <div
          className="shrink-0 rounded-sm"
          style={{
            width: 12,
            height: 12,
            background: isRedCard ? '#EE5E52' : '#E7D93F',
          }}
          aria-label={isRedCard ? 'Red card' : 'Yellow card'}
        />
      </div>
    )
  }

  if (isCorner) {
    return (
      <div className={`flex flex-row items-center gap-2.5 ${align === 'right' ? 'flex-row-reverse' : ''}`}>
        <span className={`truncate ${textAlign}`} style={{ ...textStyle, color: primaryColor }}>
          {item.strTimeline || item.strPlayer || '–'}
        </span>
        <Flag className="shrink-0" style={{ width: 12, height: 12, color: 'var(--detail-header-text)' }} strokeWidth={1.5} />
      </div>
    )
  }

  if (isInjury) {
    return (
      <div className={`flex flex-row items-center gap-2.5 ${align === 'right' ? 'flex-row-reverse' : ''}`}>
        <div className="flex flex-col min-w-0">
          <span className={`truncate block ${textAlign}`} style={{ ...textStyle, color: primaryColor }}>
            {item.strPlayer || item.strTimeline || '–'}
          </span>
          {item.strDetail && (
            <span className={`truncate block ${textAlign}`} style={{ ...textStyle, color: secondaryColor }}>
              {item.strDetail}
            </span>
          )}
        </div>
        <User className="shrink-0" style={{ width: 12, height: 12, color: 'var(--detail-header-text)' }} strokeWidth={1.5} />
      </div>
    )
  }

  if (isOffThePost) {
    return (
      <div className={`flex flex-row items-center gap-2.5 ${align === 'right' ? 'flex-row-reverse' : ''}`}>
        <div className="flex flex-col min-w-0">
          <span className={`truncate block ${textAlign}`} style={{ ...textStyle, color: primaryColor }}>
            {item.strPlayer || '–'}
          </span>
          {item.strDetail && (
            <span className={`truncate block ${textAlign}`} style={{ ...textStyle, color: secondaryColor }}>
              {item.strDetail}
            </span>
          )}
        </div>
        <OffThePostIcon />
      </div>
    )
  }

  return (
    <div className={`flex flex-row items-center gap-2.5 ${align === 'right' ? 'flex-row-reverse' : ''}`}>
      <span className={`truncate ${textAlign}`} style={{ ...textStyle, color: primaryColor }}>
        {item.strTimeline || item.strPlayer || item.strDetail || 'Event'}
      </span>
    </div>
  )
}

function SoccerBallIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-label="Goal"
    >
      <circle cx="6" cy="6" r="5.5" fill="#00FFA5" stroke="rgba(0,0,0,0.2)" strokeWidth="0.4" />
      <path
        d="M6 1.2 A4 4 0 0 1 10 6 A4 4 0 0 1 6 10.8 A4 4 0 0 1 2 6 A4 4 0 0 1 6 1.2 Z"
        fill="none"
        stroke="rgba(0,0,0,0.3)"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path d="M6 1.2 L6 10.8 M2 6 L10 6" stroke="rgba(0,0,0,0.25)" strokeWidth="0.4" />
    </svg>
  )
}

function OffThePostIcon() {
  return (
    <div
      className="shrink-0 relative box-border"
      style={{
        width: 12,
        height: 12,
        borderWidth: '2px 2px 0 0',
        borderStyle: 'solid',
        borderColor: 'var(--detail-header-text)',
        borderRadius: '1px 1px 0 0',
      }}
      aria-label="Off the post"
    >
      <Circle
        className="absolute right-0 top-0"
        style={{ width: 10, height: 10, color: 'var(--detail-header-text)' }}
        strokeWidth={1.5}
      />
    </div>
  )
}
