import { Link } from 'react-router-dom'
import { MoreVertical } from 'lucide-react'
import type { SportsDbEvent } from '../../types/sportsdb'
import { ROUTES } from '../../constants/api'

interface MatchCardProps {
  event: SportsDbEvent
  isFirst?: boolean
}

export function MatchCard({ event, isFirst }: MatchCardProps) {
  const status = event.strStatus || 'Not Started'
  const isFinished = status.toLowerCase().includes('finished')
  const isLive =
    !isFinished &&
    (status.toLowerCase().includes('live') ||
      status.toLowerCase().includes('play') ||
      status.toLowerCase().includes('1st') ||
      status.toLowerCase().includes('2nd') ||
      status.toLowerCase() === '2h')
  const isHalfTime = !isFinished && status.toLowerCase().includes('half')

  const homeScore = event.intHomeScore != null ? String(event.intHomeScore) : null
  const awayScore = event.intAwayScore != null ? String(event.intAwayScore) : null

  const statusLabel = isFinished
    ? 'FT'
    : isHalfTime
      ? 'HT'
      : isLive
        ? event.strTime?.slice(0, 5) ?? '63\''
        : event.strTime?.slice(0, 5) ?? '23:00'

  const showLiveIndicator = isLive || isHalfTime
  const isChampionsLeague = event.idLeague === '4480'
  
  // AGG shown for UCL winner (home team wins on aggregate)
  const showAggHome = isFinished && isChampionsLeague && homeScore && awayScore && Number(homeScore) > Number(awayScore)
  // PEN shown for away team winning on penalties
  const showPenAway = isFinished && isChampionsLeague && homeScore && awayScore && Number(awayScore) > Number(homeScore)
  // Red card indicators
  const showRedCardHome = isFinished && event.redCardHome === true
  const showRedCardAway = isFinished && event.redCardAway === true

  const homeLogoUrl = event.strHomeTeamBadge || event.strLeagueBadge || null
  const awayLogoUrl = event.strAwayTeamBadge || event.strLeagueBadge || null

  return (
    <Link
      to={ROUTES.matchDetails(event.idEvent)}
      className="group block w-full"
    >
      <div
        className={`flex items-center w-full py-2 min-w-0 h-[76px] ${isFirst ? '' : 'border-b'}`}
        style={{
          ...(isFirst ? {} : { borderColor: '#292B41' }),
        }}
      >
        {/* Detail section with left border */}
        <div
          className="flex flex-row items-center flex-1 h-[60px] min-w-0 border-l-[3px] border-solid"
          style={{
            borderLeftColor: isFinished ? '#EE5E52' : showLiveIndicator ? '#00FFA5' : '#374151',
            background: showLiveIndicator ? 'linear-gradient(90deg, rgba(0, 255, 165, 0.1) 0%, rgba(17, 24, 39, 0) 30.77%)' : 'transparent',
          }}
        >
          {/* Time column - 56px width */}
          <div className="flex flex-col justify-center items-center shrink-0 w-[56px] h-full gap-1">
            <span
              className="font-sans font-normal text-[12px] leading-4 w-[56px] h-4 flex items-center justify-center text-center"
              style={{ color: showLiveIndicator ? '#00FFA5' : 'var(--page-text)' }}
            >
              {statusLabel}
            </span>
            {showLiveIndicator && (
              <span className="flex flex-col justify-center items-start w-4 h-[2px] overflow-hidden">
                <span
                  className="w-4 h-full rounded-[100px] bg-[#00FFA5] flex-1 shrink-0"
                  style={{ 
                    animation: 'livePulse 2.6s cubic-bezier(0.33, 1, 0.68, 1) infinite',
                    animationDelay: '0s'
                  }}
                />
              </span>
            )}
          </div>

          {/* Match section - padding 8px, gap 8px */}
          <div className="flex flex-col flex-1 min-w-0 h-full p-2 gap-2">
            {/* Home team - Club row with gap 8px */}
            <div className="flex flex-row items-center gap-2 min-w-0">
              <div
                className="shrink-0 w-4 h-4 rounded-full flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: 'var(--card-bg-soft)', border: '1px solid var(--card-border)' }}
              >
                {homeLogoUrl ? (
                  <img 
                    src={homeLogoUrl} 
                    alt={`${event.strHomeTeam} logo`} 
                    className="w-full h-full object-contain" 
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'block';
                    }}
                  />
                ) : null}
                <span 
                  className="text-[8px]" 
                  style={{ 
                    display: homeLogoUrl ? 'none' : 'block',
                    color: 'var(--text-muted)'
                  }}
                >
                  {event.strHomeTeam?.slice(0, 2).toUpperCase() ?? '—'}
                </span>
              </div>
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="font-sans font-normal text-[12px] leading-4 truncate" style={{ color: 'var(--page-text)' }}>
                  {event.strHomeTeam}
                </span>
                {showAggHome && (
                  <span
                    className="inline-flex items-center gap-0.5 px-1 py-1 rounded-full shrink-0 text-[10px] font-normal text-[#16a34a]"
                    style={{ backgroundColor: 'var(--card-bg-soft)', border: '1px solid #16a34a20' }}
                    aria-label="Aggregate winner"
                  >
                    <span aria-hidden>✓</span> AGG
                  </span>
                )}
                {showRedCardHome && (
                  <span 
                    className="shrink-0 w-[6px] h-[8px] bg-[#EE5E52] rounded-[1px]" 
                    style={{ transform: 'rotate(9.34deg)' }}
                    aria-label="Red card" 
                  />
                )}
              </div>
              {/* Score section with bracket and main score */}
              {homeScore && (
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-sans font-normal text-[12px] leading-4 tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    [{homeScore}]
                  </span>
                  <span className="font-sans font-semibold text-[12px] leading-4 tabular-nums" style={{ color: 'var(--page-text)' }}>
                    {homeScore}
                  </span>
                </div>
              )}
            </div>

            {/* Away team - Club row with gap 8px */}
            <div className="flex flex-row items-center gap-2 min-w-0">
              <div
                className="shrink-0 w-4 h-4 rounded-full flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: 'var(--card-bg-soft)', border: '1px solid var(--card-border)' }}
              >
                {awayLogoUrl ? (
                  <img 
                    src={awayLogoUrl} 
                    alt={`${event.strAwayTeam} logo`} 
                    className="w-full h-full object-contain" 
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'block';
                    }}
                  />
                ) : null}
                <span 
                  className="text-[8px]" 
                  style={{ 
                    display: awayLogoUrl ? 'none' : 'block',
                    color: 'var(--text-muted)'
                  }}
                >
                  {event.strAwayTeam?.slice(0, 2).toUpperCase() ?? '—'}
                </span>
              </div>
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="font-sans font-normal text-[12px] leading-4 truncate" style={{ color: 'var(--page-text)' }}>
                  {event.strAwayTeam}
                </span>
                {showRedCardAway && (
                  <span 
                    className="shrink-0 w-[6px] h-[8px] bg-[#EE5E52] rounded-[1px]" 
                    style={{ transform: 'rotate(9.34deg)' }}
                    aria-label="Red card" 
                  />
                )}
                {showPenAway && (
                  <span
                    className="inline-flex items-center gap-0.5 px-1 py-1 rounded-full shrink-0 text-[10px] font-normal text-[#16a34a]"
                    style={{ backgroundColor: 'var(--card-bg-soft)', border: '1px solid #16a34a20' }}
                    aria-label="Won on penalties"
                  >
                    <span aria-hidden>✓</span> PEN
                  </span>
                )}
              </div>
              {/* Score section with bracket and main score */}
              {awayScore && (
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-sans font-normal text-[12px] leading-4 tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    [{awayScore}]
                  </span>
                  <span className="font-sans font-semibold text-[12px] leading-4 tabular-nums" style={{ color: 'var(--page-text)' }}>
                    {awayScore}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Action - padding 0px 0px 0px 8px, gap 8px */}
        <div className="flex items-center shrink-0 pl-2 w-6 h-full">
          <button
            type="button"
            className="flex items-center justify-center w-4 h-4 opacity-60 hover:opacity-100"
            style={{ color: 'var(--page-text)' }}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
            aria-label="More options"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  )
}
