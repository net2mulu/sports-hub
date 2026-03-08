import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ChevronDown, Menu as MenuIcon, X, Moon, Sun, Cloud, Database } from 'lucide-react'
import { useApp } from '../../context/AppContext'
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, setTheme, dataSource, setDataSource } = useApp()

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <>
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
            onClick={() => setMobileMenuOpen(true)}
          >
            <MenuIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>

    {/* Mobile sidebar: overlay + drawer from right */}
    {mobileMenuOpen && (
      <div className="fixed inset-0 z-30 md:hidden" aria-modal="true" role="dialog" aria-label="Menu">
        {/* Backdrop */}
        <button
          type="button"
          className="absolute inset-0 bg-black/50 transition-opacity"
          aria-label="Close menu"
          onClick={closeMobileMenu}
        />
        {/* Drawer from right */}
        <div
          className="absolute top-0 right-0 bottom-0 w-[min(320px,85vw)] bg-[#1D1E2B] shadow-xl flex flex-col animate-[slideInRight_0.2s_ease-out]"
          style={{ animationFillMode: 'forwards' }}
        >
          <div className="flex items-center justify-between h-[60px] px-4 border-b border-[#292B41]">
            <span className="text-white font-semibold text-lg">Menu</span>
            <button
              type="button"
              className="h-9 w-9 flex items-center justify-center rounded-full bg-white/10 text-white"
              aria-label="Close menu"
              onClick={closeMobileMenu}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex flex-col p-4 gap-1 overflow-y-auto">
            {mainLinks.map((item) =>
              item.isRoute ? (
                <NavLink
                  key={item.label}
                  to={item.href}
                  className={({ isActive }) =>
                    [
                      'flex items-center px-4 py-3 rounded-lg text-[16px] font-normal',
                      isActive ? 'bg-[#6D00FF]/20 text-[#00FFA5]' : 'text-white hover:bg-white/10',
                    ].join(' ')
                  }
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </NavLink>
              ) : (
                <span
                  key={item.label}
                  className={[
                    'flex items-center px-4 py-3 rounded-lg text-[16px]',
                    item.disabled ? 'text-[#6B7280] cursor-default' : 'text-white hover:bg-white/10 cursor-pointer',
                  ].join(' ')}
                  onClick={() => !item.disabled && closeMobileMenu()}
                >
                  {item.label}
                </span>
              ),
            )}
          </nav>
          {/* Theme & Data toggles (mobile only — desktop uses floating panel) */}
          <div className="p-4 border-t border-[#292B41] flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white">
                  {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                </span>
                <span className="text-sm font-medium text-white">Theme</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={theme === 'dark'}
                className="relative h-6 w-11 rounded-full transition-colors"
                style={{
                  backgroundColor: theme === 'dark' ? 'var(--card-bg-soft)' : 'var(--card-border)',
                }}
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                <span
                  className="absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow transition-transform"
                  style={{
                    transform: theme === 'dark' ? 'translateX(20px)' : 'translateX(0)',
                  }}
                />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white">
                  {dataSource === 'remote' ? <Cloud className="h-4 w-4" /> : <Database className="h-4 w-4" />}
                </span>
                <span className="text-sm font-medium text-white">Data</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={dataSource === 'local'}
                className="relative h-6 w-11 rounded-full transition-colors"
                style={{
                  backgroundColor: dataSource === 'local' ? 'var(--date-strip-accent)' : 'var(--card-bg-soft)',
                }}
                onClick={() => setDataSource(dataSource === 'local' ? 'remote' : 'local')}
              >
                <span
                  className="absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow transition-transform"
                  style={{
                    transform: dataSource === 'local' ? 'translateX(20px)' : 'translateX(0)',
                  }}
                />
              </button>
            </div>
          </div>
          <div className="mt-auto p-4 border-t border-[#292B41] space-y-2">
            <div className="flex items-center justify-between px-4 py-2 rounded-lg bg-white/5 text-white/90 text-sm">
              <span>Premier League</span>
              <ChevronDown className="w-4 h-4 text-white/60" />
            </div>
            <div className="flex items-center justify-between px-4 py-2 rounded-lg bg-white/5 text-white/90 text-sm">
              <span>2024/25</span>
              <ChevronDown className="w-4 h-4 text-white/60" />
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  )
}

