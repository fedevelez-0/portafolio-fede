import test from 'node:test'
import assert from 'node:assert/strict'
import { DRAG_THRESHOLD, getSlidePosition, getWheelStep, hasMovedBeyondThreshold, isHorizontalDrag, isPointWithinRect, SWIPE_THRESHOLD, WHEEL_BURST_TIMEOUT, WHEEL_COOLDOWN, WHEEL_THRESHOLD, wrapProjectIndex } from '../src/projectCarousel.js'

test('project carousel wraps in both directions', () => {
  assert.equal(wrapProjectIndex(4, 4), 0)
  assert.equal(wrapProjectIndex(-1, 4), 3)
  assert.equal(wrapProjectIndex(7, 4), 3)
})

test('project carousel assigns active and adjacent preview positions', () => {
  assert.equal(getSlidePosition(1, 1, 4), 'active')
  assert.equal(getSlidePosition(2, 1, 4), 'next')
  assert.equal(getSlidePosition(0, 1, 4), 'previous')
  assert.equal(getSlidePosition(3, 1, 4), 'far')
})

test('drag threshold differentiates a click from an intentional horizontal drag', () => {
  assert.equal(DRAG_THRESHOLD, 8)
  assert.equal(hasMovedBeyondThreshold(5, 5), false)
  assert.equal(hasMovedBeyondThreshold(8, 0), true)
  assert.equal(isHorizontalDrag(8, 0), true)
  assert.equal(isHorizontalDrag(8, 9), false)
  assert.equal(SWIPE_THRESHOLD, 36)
})

test('wheel navigation accumulates trackpad deltas before advancing once', () => {
  let accumulatedDelta = 0
  for (const delta of [24, 26, 22]) {
    const result = getWheelStep(accumulatedDelta, delta)
    assert.equal(result.step, 0)
    accumulatedDelta = result.accumulatedDelta
  }
  const result = getWheelStep(accumulatedDelta, 30)
  assert.equal(result.step, 1)
  assert.equal(result.accumulatedDelta, 0)
  assert.equal(WHEEL_THRESHOLD, 96)
  assert.equal(WHEEL_COOLDOWN, 560)
  assert.equal(WHEEL_BURST_TIMEOUT, 160)
})

test('wheel hitbox accepts only points inside the active card rectangle', () => {
  const rect = { left: 100, top: 80, right: 500, bottom: 320 }
  assert.equal(isPointWithinRect(100, 80, rect), true)
  assert.equal(isPointWithinRect(500, 320, rect), true)
  assert.equal(isPointWithinRect(99, 160, rect), false)
  assert.equal(isPointWithinRect(320, 321, rect), false)
})
