import { Outlet } from 'react-router-dom'
import { TopNav } from './components/layout/TopNav'
import { FloatingSwitches } from './components/FloatingSwitches'
import { ApiNotificationBadge } from './components/ApiNotificationBadge'

function App() {
  return (
    <div
      className="min-h-screen flex flex-col text-(--page-text)"
      style={{ backgroundColor: 'var(--page-bg)' }}
    >
      <TopNav />
      <main
        className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-10 pt-[76px] pb-6"
        style={{ backgroundColor: 'var(--page-bg)' }}
      >
        <Outlet />
      </main>
      <ApiNotificationBadge />
      <FloatingSwitches />
    </div>
  )
}

export default App
