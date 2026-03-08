import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'

export function ApiNotificationBadge() {
  const { dataSource } = useApp()
  const [isVisible, setIsVisible] = useState(false)
  const [countdown, setCountdown] = useState(10)

  useEffect(() => {
    if (dataSource === 'local') {
      setIsVisible(true)
      setCountdown(10)
      
      const countdownInterval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setIsVisible(false)
            return 10
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(countdownInterval)
    } else {
      setIsVisible(false)
      setCountdown(10)
    }
  }, [dataSource])

  if (!isVisible) return null

  return (
    <div
      className="fixed left-4 right-4 bottom-4 md:left-1/2 md:right-auto md:-translate-x-1/2 z-50 px-4 py-3 rounded-lg shadow-lg border md:max-w-md mx-auto min-w-0"
      style={{
        backgroundColor: 'var(--card-bg)',
        borderColor: 'var(--card-border)',
        color: 'var(--page-text)',
      }}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-2 h-2 rounded-full bg-amber-500 mt-2"></div>
        <div className="flex-1 text-sm">
          <div className="flex items-center justify-between mb-1">
            <p className="font-medium">Using Local Fallback Data</p>
            <span className="text-xs font-mono bg-amber-500/20 text-amber-600 px-2 py-1 rounded">
              {countdown}s
            </span>
          </div>
          <p className="text-xs opacity-80">
            API data may not match UI and has heavy retry limitations. Toggle back to remote data to see live results.
          </p>
        </div>
      </div>
    </div>
  )
}