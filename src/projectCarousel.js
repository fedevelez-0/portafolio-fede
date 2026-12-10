export function wrapProjectIndex(index, total) {
  return total ? (index % total + total) % total : 0
}

export function getSlidePosition(index, activeIndex, total) {
  if (!total) return 'far'
  const distance = wrapProjectIndex(index - activeIndex, total)
  if (distance === 0) return 'active'
  if (distance === 1) return 'next'
  if (distance === total - 1) return 'previous'
  return 'far'
}

export const DRAG_THRESHOLD = 8
export const SWIPE_THRESHOLD = 36
export const WHEEL_THRESHOLD = 96
export const WHEEL_COOLDOWN = 560
export const WHEEL_BURST_TIMEOUT = 160

export function hasMovedBeyondThreshold(deltaX, deltaY, threshold = DRAG_THRESHOLD) {
  return Math.hypot(deltaX, deltaY) >= threshold
}

export function isHorizontalDrag(deltaX, deltaY, threshold = DRAG_THRESHOLD) {
  return Math.abs(deltaX) >= threshold && Math.abs(deltaX) > Math.abs(deltaY)
}

export function getWheelStep(accumulatedDelta, delta, threshold = WHEEL_THRESHOLD) {
  const nextDelta = accumulatedDelta + delta
  if (Math.abs(nextDelta) < threshold) return { step: 0, accumulatedDelta: nextDelta }
  return { step: nextDelta > 0 ? 1 : -1, accumulatedDelta: 0 }
}

export function isPointWithinRect(x, y, rect) {
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
}

export function attachProjectCarousel(stage, total, onActiveChange) {
  let activeIndex = 0
  let gesture = null
  let suppressClick = false
  let clickReset = 0
  let pointerX = 0
  let pointerY = 0
  let hasPointerPosition = false
  let isAnimating = false
  let wheelDelta = 0
  let wheelGestureLocked = false
  let hasNavigatedWheelGesture = false
  let wheelEndTimer = 0
  let wheelCooldownTimer = 0

  const goTo = index => {
    activeIndex = wrapProjectIndex(index, total)
    onActiveChange(activeIndex)
  }

  const onPointerDown = event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const control = event.target.closest('a, button, input, textarea, select')
    const isMobilePreview = control?.classList.contains('featured-project--preview') && window.matchMedia('(max-width: 767.98px)').matches
    if (control && !isMobilePreview) return
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false, moved: false }
  }

  const onPointerMove = event => {
    if (Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) {
      pointerX = event.clientX
      pointerY = event.clientY
      hasPointerPosition = true
    }
    if (!gesture || gesture.id !== event.pointerId) return
    const deltaX = event.clientX - gesture.x
    const deltaY = event.clientY - gesture.y
    if (hasMovedBeyondThreshold(deltaX, deltaY)) gesture.moved = true
    if (!gesture.dragging) {
      if (!isHorizontalDrag(deltaX, deltaY)) return
      gesture.dragging = true
      stage.classList.add('is-dragging')
      stage.setPointerCapture(event.pointerId)
    }
    event.preventDefault()
  }

  const onPointerUp = event => {
    if (!gesture || gesture.id !== event.pointerId) return
    const deltaX = event.clientX - gesture.x
    const wasDragging = gesture.dragging
    const wasMoved = gesture.moved
    const id = gesture.id
    gesture = null
    stage.classList.remove('is-dragging')
    if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id)
    if (wasDragging && Math.abs(deltaX) >= SWIPE_THRESHOLD) goTo(activeIndex + (deltaX < 0 ? 1 : -1))
    if (wasMoved) {
      suppressClick = true
      window.clearTimeout(clickReset)
      clickReset = window.setTimeout(() => { suppressClick = false }, 0)
    }
  }

  const cancelGesture = () => {
    if (!gesture) return
    const { id } = gesture
    gesture = null
    stage.classList.remove('is-dragging')
    if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id)
  }

  const onKeyDown = event => {
    if (event.target.closest('a, button, input, textarea, select') || event.altKey || event.ctrlKey || event.metaKey) return
    const destinations = {
      ArrowLeft: activeIndex - 1,
      ArrowRight: activeIndex + 1,
      Home: 0,
      End: total - 1,
    }
    if (!(event.key in destinations)) return
    event.preventDefault()
    goTo(destinations[event.key])
  }

  const onClickCapture = event => {
    if (!suppressClick) return
    suppressClick = false
    window.clearTimeout(clickReset)
    event.preventDefault()
    event.stopPropagation()
  }

  const isPointerInsideActiveCard = () => {
    const activeCard = stage.querySelector('[data-carousel-active="true"]')
    return Boolean(activeCard && hasPointerPosition && isPointWithinRect(pointerX, pointerY, activeCard.getBoundingClientRect()))
  }

  const onWheel = event => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const delta = event.deltaY
    if (!delta) return

    if (Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) {
      pointerX = event.clientX
      pointerY = event.clientY
      hasPointerPosition = true
    }

    if (!wheelGestureLocked) {
      if (!isPointerInsideActiveCard()) return
      wheelGestureLocked = true
      hasNavigatedWheelGesture = false
      wheelDelta = 0
    }

    event.preventDefault()
    window.clearTimeout(wheelEndTimer)
    wheelEndTimer = window.setTimeout(() => {
      wheelGestureLocked = false
      hasNavigatedWheelGesture = false
      wheelDelta = 0
    }, WHEEL_BURST_TIMEOUT)

    if (isAnimating || hasNavigatedWheelGesture) return
    const next = getWheelStep(wheelDelta, delta)
    wheelDelta = next.accumulatedDelta
    if (!next.step) return
    hasNavigatedWheelGesture = true
    isAnimating = true
    goTo(activeIndex + next.step)
    window.clearTimeout(wheelCooldownTimer)
    wheelCooldownTimer = window.setTimeout(() => { isAnimating = false }, WHEEL_COOLDOWN)
  }

  const listeners = [
    ['pointerdown', onPointerDown], ['pointermove', onPointerMove], ['pointerup', onPointerUp],
    ['pointercancel', cancelGesture], ['lostpointercapture', cancelGesture], ['keydown', onKeyDown], ['click', onClickCapture, true], ['wheel', onWheel, { passive: false }],
  ]
  listeners.forEach(([name, listener, options]) => stage.addEventListener(name, listener, options))

  return {
    goTo,
    previous: () => goTo(activeIndex - 1),
    next: () => goTo(activeIndex + 1),
    destroy() {
      listeners.forEach(([name, listener, options]) => stage.removeEventListener(name, listener, options))
      window.clearTimeout(clickReset)
      window.clearTimeout(wheelEndTimer)
      window.clearTimeout(wheelCooldownTimer)
      cancelGesture()
    },
  }
}
