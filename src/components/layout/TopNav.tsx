import { NavLink } from 'react-router-dom'
import { ChevronDown, Menu as MenuIcon } from 'lucide-react'
import logo from '/logo.png'
import globeIcon from '/globe.png'
import soccerIcon from '/soccer.png'
import englandIcon from '/england.png'
import ukIcon from '/uk.png'

const mainLinks = [
  { label: 'Live', href: '#', isRoute: false, disabled: false },
  { label: 'Matches', href: '/', isRoute: true, disabled: false },
  { label: 'Standings', href: '#', isRoute: false, disabled: true },
  { label: 'Teams', href: '#', isRoute: false, disabled: false },
  { label: 'Comparison', href: '#', isRoute: false, disabled: false },
  { label: 'Statistics', href: '#', isRoute: false, disabled: false },
  { label: 'Venues', href: '#', isRoute: false, disabled: false },
]

export function TopNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-20 h-[60px] w-full bg-[#6D00FF] shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 gap-8">
        {/* Left: logo (200x60 area) */}
        <div className="flex items-center justify-start w-[200px] h-[60px]">
          <img
            src={logo}
            alt="The Sports Hub"
            className="w-[200px] h-[60px] object-contain"
          />
        </div>

        {/* Center: main menu (desktop only, matches Figma spacing) */}
        <nav className="hidden md:flex items-center justify-center w-[661px] h-[43px] mx-auto gap-1 text-[18px] leading-[27px] font-normal font-sans">
          {mainLinks.map((item) =>
            item.isRoute ? (
              <NavLink
                key={item.label}
                to={item.href}
                className={({ isActive }) =>
                  [
                    'box-border flex items-center px-2 py-2 gap-4 h-[43px]',
                    isActive
                      ? 'border-b-2 border-[#00FFA5]'
                      : 'border-b-2 border-transparent',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <span
                    className={[
                      'font-normal text-[18px] leading-[27px]',
                      isActive ? 'text-[#00FFA5]' : 'text-white',
                    ].join(' ')}
                  >
                    {item.label}
                  </span>
                )}
              </NavLink>
            ) : (
              <span
                key={item.label}
                className={[
                  'box-border flex items-center px-2 py-2 gap-4 h-[43px] border-b-2 border-transparent',
                  item.disabled ? 'cursor-default' : 'cursor-pointer',
                ].join(' ')}
              >
                <span
                  className={[
                    'font-normal text-[18px] leading-[27px]',
                    item.disabled ? 'text-[#CAC4D0]' : 'text-white',
                  ].join(' ')}
                >
                  {item.label}
                </span>
              </span>
            ),
          )}
        </nav>

        {/* Right: filter chips and selectors */}
        {/* Desktop layout */}
        <div className="hidden md:flex items-center justify-end w-[513px] gap-3">
          {/* Globe icon */}
          <button className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/20">
            <img src={globeIcon} alt="Globe" className="w-5 h-5" />
          </button>
          {/* Ball icon */}
          <button className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/20">
            <img src={soccerIcon} alt="Soccer" className="w-5 h-5" />
          </button>

          <button className="inline-flex items-center justify-center px-4 py-2 gap-2 h-10 bg-black/15 rounded-full">
            <img
              src={englandIcon}
              alt="England"
              className="w-4 h-4 rounded-full"
            />
            <span className="text-[16px] leading-[24px] font-medium text-[#E6E0E9]">
              Premier League
            </span>
            <ChevronDown className="w-4 h-4 text-[#CAC4D0]" />
          </button>

          <button className="inline-flex items-center justify-center px-4 py-2 gap-2 h-10 bg-black/15 rounded-full">
            <span className="text-[16px] leading-[24px] font-medium text-[#E6E0E9]">
              2024/25
            </span>
            <ChevronDown className="w-4 h-4 text-[#CAC4D0]" />
          </button>

          <button className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/15">
            <img src={ukIcon} alt="UK" className="w-6 h-6 rounded-full" />
          </button>
        </div>

        {/* Mobile layout: icons + season + hamburger */}
        <div className="flex items-center gap-2 md:hidden flex-1 justify-end">
          {/* Icons row */}
          <button className="h-8 w-8 flex items-center justify-center rounded-full bg-black/20">
            <img src={globeIcon} alt="Globe" className="w-5 h-5" />
          </button>
          <button className="h-8 w-8 flex items-center justify-center rounded-full bg-black/20">
            <img src={soccerIcon} alt="Soccer" className="w-5 h-5" />
          </button>
          <button className="h-8 w-8 flex items-center justify-center rounded-full bg-black/20">
            <img src={ukIcon} alt="UK" className="w-5 h-5 rounded-full" />
          </button>

          {/* Season pill */}
          <button className="h-9 px-3 flex items-center gap-2 rounded-full bg-black/20">
            <span className="text-[13px] font-medium text-white">2024/25</span>
            <ChevronDown className="w-3 h-3 text-[#CAC4D0]" />
          </button>

          {/* Hamburger menu icon */}
          <button
            type="button"
            className="h-9 w-9 flex items-center justify-center rounded-full bg-black/20 text-white"
            aria-label="Open menu"
          >
            <MenuIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  )
}

