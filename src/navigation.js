const navigationEvent = 'portfolio:navigate'
let navigationKey = 0
let locationSnapshot

export function getLocationSnapshot() {
  const pathname = typeof window === 'undefined' ? '/' : window.location.pathname
  const search = typeof window === 'undefined' ? '' : window.location.search
  const hash = typeof window === 'undefined' ? '' : window.location.hash
  const url = pathname + search + hash

  if (!locationSnapshot || locationSnapshot.url !== url || locationSnapshot.key !== navigationKey) {
    locationSnapshot = { url, pathname, hash, key: navigationKey }
  }

  return locationSnapshot
}

export function subscribeToNavigation(listener) {
  window.addEventListener(navigationEvent, listener)
  window.addEventListener('popstate', listener)
  window.addEventListener('hashchange', listener)

  return () => {
    window.removeEventListener(navigationEvent, listener)
    window.removeEventListener('popstate', listener)
    window.removeEventListener('hashchange', listener)
  }
}

export function navigate(to) {
  const destination = new URL(to, window.location.href)
  if (destination.href !== window.location.href) {
    window.history.pushState(null, '', to)
  }
  navigationKey += 1
  window.dispatchEvent(new Event(navigationEvent))
}
