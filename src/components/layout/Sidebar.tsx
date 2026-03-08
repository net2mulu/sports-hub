import { NavLink } from 'react-router-dom'

const primaryNavItems = [
  { label: 'Live', to: '/', badge: '6' },
  { label: 'Matches', to: '/', badge: undefined },
  { label: 'Standings', to: '/', badge: undefined },
]

export function Sidebar() {
  return (
    <aside className="hidden lg:flex w-64 xl:w-72 flex-col bg-[#040511] border-r border-sh-border-soft shadow-sh-card">
      <div className="h-18 px-6 pt-6 pb-4 flex items-center gap-3">
        <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-[#38f9d7] to-[#43e97b] flex items-center justify-center text-xs font-black text-[#050711] tracking-tight">
          SH
        </div>
        <div className="flex flex-col">
          <span className="text-[20px] leading-tight font-semibold tracking-tight">
            The Sports Hub
          </span>
          <span className="text-[11px] uppercase tracking-[0.24em] text-sh-muted">
            Dashboard
          </span>
        </div>
      </div>

      <div className="px-4 pt-4">
        <div className="rounded-3xl bg-sh-panel-soft/80 border border-sh-border-soft px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1f2937] text-[11px] font-semibold">
              ⚽
            </span>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.18em] text-sh-muted">
                Competition
              </span>
              <span className="text-[13px] font-medium">English League 1</span>
            </div>
          </div>
          <span className="text-[11px] text-sh-muted">2025 / 26</span>
        </div>
      </div>

      <nav className="mt-6 px-2 space-y-1 text-[13px]">
        {primaryNavItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              [
                'flex items-center justify-between rounded-full px-4 py-2.5 transition-colors',
                isActive
                  ? 'bg-[#161935] text-sh-text'
                  : 'text-sh-text-soft hover:bg-[#101328]',
              ].join(' ')
            }
          >
            <span>{item.label}</span>
            {item.badge && (
              <span className="inline-flex min-w-[1.5rem] justify-center rounded-full bg-sh-accent-soft px-2 py-0.5 text-[11px] font-semibold text-sh-accent">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto px-4 pb-6 pt-4 text-[11px] text-sh-muted">
        <div className="flex items-center justify-between rounded-2xl border border-dashed border-sh-border-soft px-3 py-3">
          <div className="flex flex-col">
            <span className="font-medium text-[12px] text-sh-text">
              Premier League
            </span>
            <span>Live scores & fixtures</span>
          </div>
          <button className="rounded-full bg-[#1a1f3f] px-3 py-1 text-[11px] font-semibold text-sh-text">
            Change
          </button>
        </div>
      </div>
    </aside>
  )
}

