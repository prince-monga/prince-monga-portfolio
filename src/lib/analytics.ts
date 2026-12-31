const containerId = import.meta.env.VITE_GTM_CONTAINER_ID?.trim() || 'GTM-TC5KWCWR'

export const isTagManagerConfigured = /^GTM-[A-Z0-9]+$/.test(containerId ?? '')

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

let initialized = false

function initializeTagManager() {
  if (!isTagManagerConfigured || initialized) return

  window.dataLayer = window.dataLayer ?? []
  window.gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args)
  }

  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`
  script.dataset.analytics = 'google-tag-manager'
  document.head.appendChild(script)

  initialized = true
}

export function trackPageView(path: string) {
  if (!isTagManagerConfigured) return
  initializeTagManager()
  window.gtag?.('event', 'page_view', {
    page_path: path,
    page_title: document.title,
    page_location: `${window.location.origin}${path}`,
  })
}

export function updateAnalyticsConsent(choice: 'granted' | 'denied') {
  if (!initialized) return
  window.gtag?.('consent', 'update', { analytics_storage: choice })
}
