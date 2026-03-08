import { Moon, Sun, Cloud, Database } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function FloatingSwitches() {
  const { theme, setTheme, dataSource, setDataSource } = useApp()

  return (
    <div
      className="fixed z-40 hidden md:flex flex-col gap-3 rounded-2xl border p-3 shadow-lg min-w-[200px] bottom-6 right-6"
      style={{
        backgroundColor: 'var(--card-bg)',
        borderColor: 'var(--card-border)',
      }}
      aria-label="Settings"
    >
      {/* Theme */}
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-current">
          {theme === 'dark' ? (
            <Moon className="h-4 w-4" aria-hidden />
          ) : (
            <Sun className="h-4 w-4" aria-hidden />
          )}
        </span>
        <div className="flex flex-col">
          <span className="text-xs font-medium opacity-80">Theme</span>
          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Dark mode' : 'Light mode'}
            className="relative h-6 w-11 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-(--date-strip-accent) focus:ring-offset-2 focus:ring-offset-(--page-bg)"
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
      </div>

      {/* Data source */}
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-current">
          {dataSource === 'remote' ? (
            <Cloud className="h-4 w-4" aria-hidden />
          ) : (
            <Database className="h-4 w-4" aria-hidden />
          )}
        </span>
        <div className="flex flex-col">
          <span className="text-xs font-medium opacity-80">Data</span>
          <button
            type="button"
            role="switch"
            aria-checked={dataSource === 'local'}
            aria-label={dataSource === 'local' ? 'Local data' : 'Remote API'}
            className="relative h-6 w-11 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-(--date-strip-accent) focus:ring-offset-2 focus:ring-offset-(--page-bg)"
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
    </div>
  )
}
