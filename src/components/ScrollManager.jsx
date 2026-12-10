import { useEffect, useSyncExternalStore } from 'react'
import { getLocationSnapshot, subscribeToNavigation } from '../navigation.js'
import { schedulePageScroll } from '../scroll.js'

function ScrollManager() {
  const location = useSyncExternalStore(subscribeToNavigation, getLocationSnapshot, getLocationSnapshot)

  useEffect(() => schedulePageScroll(location.hash), [location])

  return null
}

export default ScrollManager
