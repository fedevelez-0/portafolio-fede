export function schedulePageScroll(hash) {
  let sectionId = hash.slice(1)
  try {
    sectionId = decodeURIComponent(sectionId)
  } catch {
    // A malformed hash should not interrupt navigation.
  }

  let observer
  const tryScroll = () => {
    // Wait for the mobile menu to finish collapsing before measuring the page.
    if (document.querySelector('.site-header .collapsing')) return false

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior })
      return true
    }

    const section = document.getElementById(sectionId)
    if (!section) return false
    section.scrollIntoView({ behavior, block: 'start' })
    return true
  }

  const frameId = window.requestAnimationFrame(() => {
    if (tryScroll()) return

    observer = new MutationObserver(() => {
      if (tryScroll()) observer.disconnect()
    })
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    })
  })

  return () => {
    window.cancelAnimationFrame(frameId)
    observer?.disconnect()
  }
}
