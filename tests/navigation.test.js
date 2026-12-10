import test from 'node:test'
import assert from 'node:assert/strict'
import { getLocationSnapshot, navigate, subscribeToNavigation } from '../src/navigation.js'
import { schedulePageScroll } from '../src/scroll.js'

function createBrowser(context, url = '/') {
  const previous = { window: globalThis.window, document: globalThis.document, MutationObserver: globalThis.MutationObserver }
  const browser = new EventTarget()
  const history = [new URL(url, 'https://portfolio.test')]
  let position = 0
  let frameId = 0
  const frames = new Map()
  const elements = new Map()
  const observers = []
  const scrolls = []
  const state = { reducedMotion: false, collapsing: false }

  Object.defineProperty(browser, 'location', { get: () => history[position] })
  browser.history = {
    get length() { return history.length },
    pushState(_data, _title, destination) {
      history.splice(position + 1)
      history.push(new URL(destination, browser.location))
      position++
    },
    back() { position--; browser.dispatchEvent(new Event('popstate')) },
    forward() { position++; browser.dispatchEvent(new Event('popstate')) },
  }
  browser.matchMedia = () => ({ matches: state.reducedMotion })
  browser.scrollTo = options => scrolls.push({ target: 'top', ...options })
  browser.requestAnimationFrame = callback => { frames.set(++frameId, callback); return frameId }
  browser.cancelAnimationFrame = id => frames.delete(id)
  globalThis.window = browser
  globalThis.document = {
    body: {},
    getElementById: id => elements.get(id) || null,
    querySelector: () => state.collapsing ? {} : null,
  }
  globalThis.MutationObserver = class {
    constructor(callback) { this.callback = callback; this.connected = false; observers.push(this) }
    observe() { this.connected = true }
    disconnect() { this.connected = false }
  }

  context.after(() => {
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete globalThis[name]
      else globalThis[name] = value
    }
  })

  return {
    browser, state, scrolls, observers,
    mount(id) { elements.set(id, { scrollIntoView: options => scrolls.push({ target: id, ...options }) }) },
    flushFrame() { const callbacks = [...frames.values()]; frames.clear(); callbacks.forEach(callback => callback()) },
    mutate() { observers.filter(observer => observer.connected).forEach(observer => observer.callback()) },
  }
}

test('home destinations work from existing and future project routes', context => {
  createBrowser(context)
  for (const from of ['/', '/projects/sh', '/projects/sh/case-study', '/projects/future/case-study']) {
    for (const to of ['/', '/#projects', '/#about', '/#contact']) {
      navigate(from)
      navigate(to)
      const location = getLocationSnapshot()
      assert.equal(location.url, to)
      assert.equal(location.pathname, '/')
      assert.equal(location.hash, new URL(to, 'https://portfolio.test').hash)
      assert.equal(getLocationSnapshot(), location, 'unchanged snapshots must retain their identity')
    }
  }
})

test('repeated navigation retriggers scroll without duplicate history entries', context => {
  const { browser } = createBrowser(context, '/#about')
  const before = getLocationSnapshot()
  let notifications = 0
  const unsubscribe = subscribeToNavigation(() => notifications++)
  navigate('/#about')
  assert.notEqual(getLocationSnapshot(), before)
  assert.equal(browser.history.length, 1)
  assert.equal(notifications, 1)
  unsubscribe()
  navigate('/#contact')
  assert.equal(notifications, 1)
})

test('back, forward and hashchange update the shared location', context => {
  const { browser } = createBrowser(context)
  let notifications = 0
  const unsubscribe = subscribeToNavigation(() => notifications++)
  navigate('/projects/sh')
  navigate('/#projects')
  browser.history.back()
  assert.equal(getLocationSnapshot().pathname, '/projects/sh')
  browser.history.forward()
  assert.equal(getLocationSnapshot().hash, '#projects')
  browser.location.hash = '#about'
  browser.dispatchEvent(new Event('hashchange'))
  assert.equal(getLocationSnapshot().hash, '#about')
  assert.equal(notifications, 5)
  unsubscribe()
})

test('hash scrolling happens after the render frame and uses CSS alignment', context => {
  const page = createBrowser(context)
  page.mount('projects')
  const cleanup = schedulePageScroll('#projects')
  assert.deepEqual(page.scrolls, [])
  page.flushFrame()
  assert.deepEqual(page.scrolls, [{ target: 'projects', behavior: 'smooth', block: 'start' }])
  cleanup()
})

test('a section mounted later is observed and scrolled to once', context => {
  const page = createBrowser(context)
  const cleanup = schedulePageScroll('#contact')
  page.flushFrame()
  assert.deepEqual(page.scrolls, [])
  page.mount('contact')
  page.mutate()
  page.mutate()
  assert.deepEqual(page.scrolls, [{ target: 'contact', behavior: 'smooth', block: 'start' }])
  assert.equal(page.observers[0].connected, false)
  cleanup()
})

test('mobile navigation waits until the menu finishes collapsing', context => {
  const page = createBrowser(context)
  page.mount('about')
  page.state.collapsing = true
  const cleanup = schedulePageScroll('#about')
  page.flushFrame()
  page.mutate()
  assert.deepEqual(page.scrolls, [])
  page.state.collapsing = false
  page.mutate()
  assert.deepEqual(page.scrolls, [{ target: 'about', behavior: 'smooth', block: 'start' }])
  cleanup()
})

test('reduced motion uses auto for both section and top navigation', context => {
  const page = createBrowser(context)
  page.state.reducedMotion = true
  page.mount('about')
  const cleanupSection = schedulePageScroll('#about')
  page.flushFrame()
  cleanupSection()
  const cleanupTop = schedulePageScroll('')
  page.flushFrame()
  assert.deepEqual(page.scrolls, [
    { target: 'about', behavior: 'auto', block: 'start' },
    { target: 'top', behavior: 'auto', top: 0 },
  ])
  cleanupTop()
})

test('a newer navigation cancels old frames and DOM observers', context => {
  const page = createBrowser(context)
  const cancelFrame = schedulePageScroll('')
  cancelFrame()
  page.flushFrame()
  const cancelObserver = schedulePageScroll('#about')
  page.flushFrame()
  cancelObserver()
  page.mount('about')
  page.mutate()
  assert.deepEqual(page.scrolls, [])
})

test('encoded and malformed hashes are handled without breaking navigation', context => {
  const page = createBrowser(context)
  page.mount('projects')
  const cleanupEncoded = schedulePageScroll('#%70rojects')
  page.flushFrame()
  assert.equal(page.scrolls[0].target, 'projects')
  cleanupEncoded()
  const cleanupMalformed = schedulePageScroll('#%')
  assert.doesNotThrow(() => page.flushFrame())
  cleanupMalformed()
})
