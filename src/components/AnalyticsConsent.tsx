import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { isTagManagerConfigured, trackPageView, updateAnalyticsConsent } from '../lib/analytics'

type ConsentChoice = 'unknown' | 'granted' | 'denied'

interface AnalyticsConsentContextValue {
  isConfigured: boolean
  openPreferences: () => void
}

const STORAGE_KEY = 'pm-analytics-consent'
const AnalyticsConsentContext = createContext<AnalyticsConsentContextValue | null>(null)

export function useAnalyticsConsent() {
  const value = useContext(AnalyticsConsentContext)
  if (!value) throw new Error('useAnalyticsConsent must be used within AnalyticsConsentProvider')
  return value
}

function AnalyticsRouteTracker({ consent }: { consent: ConsentChoice }) {
  const location = useLocation()
  const lastPageView = useRef('')
  const previousConsent = useRef<ConsentChoice>('unknown')
  const path = location.pathname
  const navigationKey = `${path}${location.search}`

  useEffect(() => {
    if (consent !== 'unknown') updateAnalyticsConsent(consent)
  }, [consent])

  useEffect(() => {
    if (consent !== 'granted') {
      if (previousConsent.current === 'granted') lastPageView.current = ''
      previousConsent.current = consent
      return
    }

    if (previousConsent.current !== 'granted') lastPageView.current = ''
    previousConsent.current = 'granted'
    if (lastPageView.current === navigationKey) return
    lastPageView.current = navigationKey
    if (path.startsWith('/admin')) return
    queueMicrotask(() => trackPageView(path))
  }, [consent, navigationKey, path])

  return null
}

function ConsentPanel({
  visible,
  error,
  onChoose,
}: {
  visible: boolean
  error: string
  onChoose: (choice: Exclude<ConsentChoice, 'unknown'>) => void
}) {
  if (!visible || !isTagManagerConfigured) return null

  return (
    <aside
      aria-labelledby="analytics-consent-title"
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-xl rounded-xl border border-neutral-200 bg-white p-4 shadow-xl dark:border-neutral-700 dark:bg-neutral-900 sm:inset-x-auto sm:right-5 sm:bottom-5"
    >
      <h2 id="analytics-consent-title" className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        Analytics preferences
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        Optional Google Analytics helps measure visits to public pages. It stays off unless you allow it.
        You can change your choice from the footer at any time.
      </p>
      {error && <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => onChoose('denied')}
          className="min-h-11 rounded-md border border-neutral-300 px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
        >
          Reject analytics
        </button>
        <button
          type="button"
          onClick={() => onChoose('granted')}
          className="min-h-11 rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Allow analytics
        </button>
      </div>
    </aside>
  )
}

export function AnalyticsConsentProvider({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const [consent, setConsent] = useState<ConsentChoice>('unknown')
  const [preferencesOpen, setPreferencesOpen] = useState(false)
  const [storageError, setStorageError] = useState('')

  useEffect(() => {
    if (!isTagManagerConfigured) return
    try {
      const savedChoice = window.localStorage.getItem(STORAGE_KEY)
      if (savedChoice === 'granted' || savedChoice === 'denied') setConsent(savedChoice)
    } catch {
      setStorageError('Your analytics choice could not be read from this browser. Analytics will remain off until a choice can be saved.')
    }
  }, [])

  const chooseConsent = useCallback((choice: Exclude<ConsentChoice, 'unknown'>) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice)
      setConsent(choice)
      setStorageError('')
      setPreferencesOpen(false)
    } catch {
      setStorageError('Your analytics choice could not be saved. Analytics remains off; enable browser storage and try again.')
    }
  }, [])

  const openPreferences = useCallback(() => setPreferencesOpen(true), [])

  return (
    <AnalyticsConsentContext.Provider value={{ isConfigured: isTagManagerConfigured, openPreferences }}>
      {children}
      <ConsentPanel
        visible={!pathname.startsWith('/admin') && (consent === 'unknown' || preferencesOpen)}
        error={storageError}
        onChoose={chooseConsent}
      />
      <AnalyticsRouteTracker consent={consent} />
    </AnalyticsConsentContext.Provider>
  )
}
