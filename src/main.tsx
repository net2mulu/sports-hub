import { StrictMode } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppProvider } from './context/AppContext.tsx'
import { DashboardPage } from './pages/Dashboard.tsx'
import { MatchDetailsPage } from './pages/MatchDetails.tsx'
import { ROUTES } from './constants/api.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.home} element={<App />}>
          <Route index element={<DashboardPage />} />
          <Route path={ROUTES.matchDetails()} element={<MatchDetailsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </AppProvider>
  </StrictMode>,
)
