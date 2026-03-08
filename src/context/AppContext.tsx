import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const THEME_KEY = 'sports-hub-theme'
const DATA_SOURCE_KEY = 'sports-hub-data-source'

export type Theme = 'light' | 'dark'
export type DataSource = 'remote' | 'local'

interface AppContextValue {
  theme: Theme
  setTheme: (t: Theme) => void
  dataSource: DataSource
  setDataSource: (d: DataSource) => void
}

const AppContext = createContext<AppContextValue | null>(null)

function readTheme(): Theme {
  try {
    const s = localStorage.getItem(THEME_KEY)
    if (s === 'light' || s === 'dark') return s
  } catch {
    /* ignore */
  }
  return 'dark'
}

function readDataSource(): DataSource {
  try {
    const s = localStorage.getItem(DATA_SOURCE_KEY)
    if (s === 'local' || s === 'remote') return s
  } catch {
    /* ignore */
  }
  return 'remote'
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readTheme)
  const [dataSource, setDataSourceState] = useState<DataSource>(readDataSource)

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(DATA_SOURCE_KEY, dataSource)
    } catch {
      /* ignore */
    }
  }, [dataSource])

  const setDataSource = useCallback((d: DataSource) => {
    setDataSourceState(d)
  }, [])

  const value = useMemo(
    () => ({ theme, setTheme, dataSource, setDataSource }),
    [theme, setTheme, dataSource, setDataSource],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
