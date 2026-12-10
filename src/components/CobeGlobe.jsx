import { useEffect, useMemo, useRef, useState } from 'react'
import createGlobe from 'cobe'
import globePoster from '../assets/images/globe-poster.svg'
import './CobeGlobe.css'

const MARKERS = [
  { id: 'chicago', label: 'Chicago, Estados Unidos', coordinates: [41.8781, -87.6298], companies: [{ name: 'Invenergy', url: 'https://invenergy.com/' }, { name: 'Teens for Migrants', url: 'https://teens-for-migrants.com/' }] },
  { id: 'medellin', label: 'Medellín, Colombia', coordinates: [6.2442, -75.5812], companies: [{ name: 'Genius Sports', url: 'https://www.geniussports.com/' }, { name: 'THE MATCHA', url: 'https://thematchacol.com/' }, { name: 'REVÁSICA', url: 'https://master.revasica.pages.dev/' }, { name: 'SinBrief', url: 'https://sinbrief.web.app/' }] },
  { id: 'london', label: 'Londres, Reino Unido', coordinates: [51.5074, -0.1278], companies: [{ name: 'Genius Sports', url: 'https://www.geniussports.com/' }] },
  { id: 'japan', label: 'Japón', coordinates: [36.2048, 138.2529], companies: [{ name: 'THE MATCHA', url: 'https://thematchacol.com/' }] },
]

const INITIAL_VIEW = { phi: 0, theta: .23 }
// Recorrido automático: el globo viaja entre ciudades y muestra sus proyectos.
const TOUR_ORDER = ['medellin', 'chicago', 'london', 'japan']
const TOUR_TRAVEL_MS = 1800
const TOUR_HOLD_MS = 3400
const RESUME_AFTER_MS = 4000
const ARC_COLOR = [.14, .34, 1]
const easeInOut = progress => progress < .5 ? 4 * progress ** 3 : 1 - ((-2 * progress + 2) ** 3) / 2

// Ángulos que dejan una coordenada de frente al usuario (misma proyección que cobe).
function viewFor([latitude, longitude], currentPhi) {
  const target = 3 * Math.PI / 2 - longitude * Math.PI / 180
  const turns = Math.round((currentPhi - target) / (2 * Math.PI))
  return { phi: target + turns * 2 * Math.PI, theta: clamp(latitude * Math.PI / 180 * .55, .08, .5) }
}
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
// Radio del globo dentro del lienzo (cobe dibuja la esfera al 80 % del alto).
const GLOBE_RADIUS = 40

function projectMarker([latitude, longitude], { phi, theta }) {
  const lat = latitude * Math.PI / 180
  const lon = longitude * Math.PI / 180 - Math.PI
  const x = -Math.cos(lat) * Math.cos(lon)
  const y = Math.sin(lat)
  const z = Math.cos(lat) * Math.sin(lon)
  const screenX = Math.cos(phi) * x + Math.sin(phi) * z
  const screenY = Math.sin(phi) * Math.sin(theta) * x + Math.cos(theta) * y - Math.cos(phi) * Math.sin(theta) * z
  const depth = -Math.sin(phi) * Math.cos(theta) * x + Math.sin(theta) * y + Math.cos(phi) * Math.cos(theta) * z
  return { x: (screenX + 1) / 2, y: (-screenY + 1) / 2, visible: depth >= 0 || screenX ** 2 + screenY ** 2 >= .64 }
}

function ExternalIcon() {
  return <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M7 3h8v8M15 3 7.5 10.5M14 11v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3" /></svg>
}

function CobeGlobe({ t }) {
  const rootRef = useRef(null)
  const canvasRef = useRef(null)
  const globeRef = useRef(null)
  const dragRef = useRef(null)
  const drawFrame = useRef(null)
  const inertiaFrame = useRef(null)
  const closeTimer = useRef(null)
  const viewRef = useRef(INITIAL_VIEW)
  const [view, setView] = useState(INITIAL_VIEW)
  const [openLocation, setOpenLocationState] = useState(null)
  // 'user' cuando la persona abre un punto; 'auto' cuando lo abre el recorrido.
  const [openSource, setOpenSource] = useState('user')
  const [tourStop, setTourStop] = useState(null)
  const hoverRef = useRef(false)
  const focusRef = useRef(false)
  const lastInteractionRef = useRef(0)
  const setOpenLocation = (value, source = 'user') => {
    setOpenSource(source)
    setOpenLocationState(value)
  }
  // event.timeStamp usa el mismo reloj que requestAnimationFrame.
  const markInteraction = event => { lastInteractionRef.current = event.timeStamp }
  const [status, setStatus] = useState('loading')
  // Se incrementa para volver a crear el globo cuando el navegador restaura WebGL.
  const [attempt, setAttempt] = useState(0)

  // Posiciones fijas de los marcadores sobre la imagen estática (vista inicial).
  const staticMarkers = useMemo(() => MARKERS.map(marker => ({ ...marker, projection: projectMarker(marker.coordinates, INITIAL_VIEW) })), [])
  const projectedMarkers = useMemo(() => MARKERS.map(marker => ({ ...marker, projection: projectMarker(marker.coordinates, view) })), [view])

  const draw = nextView => {
    viewRef.current = nextView
    cancelAnimationFrame(drawFrame.current)
    drawFrame.current = requestAnimationFrame(() => {
      globeRef.current?.update({ phi: viewRef.current.phi, theta: viewRef.current.theta })
      setView(viewRef.current)
    })
  }

  const cancelScheduledClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = null
  }

  const closePopover = () => {
    cancelScheduledClose()
    setOpenLocation(null)
  }

  const scheduleClose = () => {
    cancelScheduledClose()
    closeTimer.current = setTimeout(() => setOpenLocation(null), 700)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!context || context.isContextLost?.()) {
      setStatus('fallback')
      return undefined
    }

    // Si la GPU falla mientras el sitio está abierto, mostramos el globo estático.
    const onContextLost = event => {
      event.preventDefault()
      setStatus('fallback')
    }
    const onContextRestored = () => {
      setStatus('loading')
      setAttempt(current => current + 1)
    }
    canvas.addEventListener('webglcontextlost', onContextLost)
    canvas.addEventListener('webglcontextrestored', onContextRestored)

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      if (!width || !height) return
      globeRef.current?.update({ width, height })
    }
    const { width, height } = canvas.getBoundingClientRect()
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    let globe
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: pixelRatio,
        width: width || 480,
        height: height || 480,
        phi: viewRef.current.phi,
        theta: viewRef.current.theta,
        dark: 0,
        diffuse: 1.15,
        mapSamples: 12000,
        mapBrightness: 4.2,
        mapBaseBrightness: .03,
        baseColor: [.97, .965, .94],
        markerColor: [.09, .09, .085],
        glowColor: [.92, .91, .88],
        markerElevation: .018,
        markers: MARKERS.map(marker => ({ id: marker.id, location: marker.coordinates, size: .026 })),
        arcs: [],
        arcColor: ARC_COLOR,
        arcWidth: .6,
        arcHeight: .28,
      })
    } catch {
      globe = null
    }
    const isReady = Boolean(globe)
    globeRef.current = globe ?? null
    let observer = null
    if (isReady) {
      resize()
      observer = new ResizeObserver(resize)
      observer.observe(canvas)
    }
    setStatus(isReady ? 'ready' : 'fallback')

    return () => {
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('webglcontextrestored', onContextRestored)
      observer?.disconnect()
      cancelAnimationFrame(drawFrame.current)
      cancelAnimationFrame(inertiaFrame.current)
      clearTimeout(closeTimer.current)
      globe?.destroy()
      globeRef.current = null
    }
  }, [attempt])

  // Bucle de animación: redibuja cuando carga el mapa (cobe no lo hace solo),
  // gira lento y recorre las ciudades. Se pausa con hover, arrastre, foco o fuera de pantalla.
  useEffect(() => {
    if (status !== 'ready') return undefined
    const root = rootRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const stops = TOUR_ORDER.map(id => MARKERS.find(marker => marker.id === id))
    let frame = 0
    let isVisible = true
    let warmupFrames = 90
    let tour = { index: -1, phase: 'idle', startedAt: performance.now() + 1200, from: viewRef.current, to: viewRef.current }

    const observer = new IntersectionObserver(([entry]) => { isVisible = entry.isIntersecting })
    observer.observe(root)

    const isPaused = now => hoverRef.current || focusRef.current || dragRef.current || now - lastInteractionRef.current < RESUME_AFTER_MS

    const render = nextView => {
      viewRef.current = nextView
      globeRef.current?.update({ phi: nextView.phi, theta: nextView.theta })
      setView(nextView)
    }

    const startTravel = now => {
      const previous = stops[tour.index] ?? stops[0]
      const index = (tour.index + 1) % stops.length
      const next = stops[index]
      tour = { index, phase: 'travel', startedAt: now, from: viewRef.current, to: viewFor(next.coordinates, viewRef.current.phi) }
      setTourStop(null)
      setOpenLocationState(current => current && null)
      globeRef.current?.update({ arcs: previous.id === next.id ? [] : [{ from: previous.coordinates, to: next.coordinates, id: `${previous.id}-${next.id}` }] })
    }

    const tick = now => {
      frame = requestAnimationFrame(tick)
      if (!isVisible || document.hidden) return
      if (warmupFrames > 0) {
        warmupFrames -= 1
        globeRef.current?.update({})
      }
      if (reduceMotion.matches || isPaused(now)) {
        if (tour.phase === 'travel') tour = { ...tour, phase: 'idle', startedAt: now }
        return
      }
      if (tour.phase === 'idle') {
        if (now >= tour.startedAt) startTravel(now)
        return
      }
      if (tour.phase === 'travel') {
        const progress = Math.min(1, (now - tour.startedAt) / TOUR_TRAVEL_MS)
        const eased = easeInOut(progress)
        render({ phi: tour.from.phi + (tour.to.phi - tour.from.phi) * eased, theta: tour.from.theta + (tour.to.theta - tour.from.theta) * eased })
        if (progress === 1) {
          tour = { ...tour, phase: 'hold', startedAt: now }
          const stop = stops[tour.index]
          setTourStop(stop.id)
          setOpenLocation(stop.id, 'auto')
        }
        return
      }
      if (tour.phase === 'hold') {
        render({ phi: viewRef.current.phi + .00008 * 16, theta: viewRef.current.theta })
        if (now - tour.startedAt >= TOUR_HOLD_MS) startTravel(now)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [status])

  useEffect(() => {
    const closeOnOutsidePress = event => {
      if (!rootRef.current?.contains(event.target) || !event.target.closest?.('.cobe-globe__marker')) {
        clearTimeout(closeTimer.current)
        closeTimer.current = null
        setOpenLocation(null)
      }
    }
    const closeOnEscape = event => {
      if (event.key === 'Escape') {
        clearTimeout(closeTimer.current)
        closeTimer.current = null
        setOpenLocation(null)
      }
    }
    document.addEventListener('pointerdown', closeOnOutsidePress)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  const startDrag = event => {
    if (status !== 'ready') return
    markInteraction(event)
    if (event.button !== undefined && event.button !== 0) return
    cancelAnimationFrame(inertiaFrame.current)
    dragRef.current = { x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY, lastTime: event.timeStamp, moved: false, verticalScroll: false, pointerType: event.pointerType, startView: viewRef.current, velocity: { x: 0, y: 0 } }
  }

  const moveDrag = event => {
    const drag = dragRef.current
    if (!drag || drag.verticalScroll) return
    const offsetX = event.clientX - drag.x
    const offsetY = event.clientY - drag.y
    if (!drag.moved && Math.abs(offsetX) + Math.abs(offsetY) > 6) {
      if (drag.pointerType === 'touch' && Math.abs(offsetY) > Math.abs(offsetX)) {
        drag.verticalScroll = true
        return
      }
      drag.moved = true
      closePopover()
      event.currentTarget.setPointerCapture?.(event.pointerId)
    }
    if (!drag.moved) return
    event.preventDefault()
    const elapsed = Math.max(1, event.timeStamp - drag.lastTime)
    drag.velocity = { x: (event.clientX - drag.lastX) / elapsed, y: (event.clientY - drag.lastY) / elapsed }
    drag.lastX = event.clientX
    drag.lastY = event.clientY
    drag.lastTime = event.timeStamp
    draw({ phi: drag.startView.phi + offsetX / 180, theta: clamp(drag.startView.theta + offsetY / 240, -.78, .78) })
  }

  const finishDrag = event => {
    const drag = dragRef.current
    if (!drag) return
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    dragRef.current = null
    if (!drag.moved || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const travel = { phi: clamp(drag.velocity.x * .45, -.12, .12), theta: clamp(drag.velocity.y * .3, -.08, .08) }
    const start = viewRef.current
    const startedAt = event.timeStamp
    const glide = timestamp => {
      const progress = Math.min(1, (timestamp - startedAt) / 240)
      const eased = 1 - ((1 - progress) ** 3)
      draw({ phi: start.phi + travel.phi * eased, theta: clamp(start.theta + travel.theta * eased, -.78, .78) })
      if (progress < 1) inertiaFrame.current = requestAnimationFrame(glide)
    }
    inertiaFrame.current = requestAnimationFrame(glide)
  }

  const toggleMarker = (event, id) => {
    event.stopPropagation()
    markInteraction(event)
    if (dragRef.current?.moved) return
    setOpenLocation(current => current === id ? null : id)
  }

  const moveWithKeyboard = event => {
    if (status !== 'ready') return
    const directions = { ArrowLeft: [-.16, 0], ArrowRight: [.16, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }
    if (!directions[event.key]) return
    event.preventDefault()
    markInteraction(event)
    const [phi, theta] = directions[event.key]
    draw({ phi: viewRef.current.phi + phi, theta: clamp(viewRef.current.theta + theta, -.78, .78) })
  }

  const renderMarker = (marker, markerStyle, extraClass = '') => {
    const isOpen = openLocation === marker.id
    const isAuto = isOpen && openSource === 'auto'
    return <div key={marker.id} className={`cobe-globe__marker${extraClass}${isOpen ? ' is-open' : ''}${tourStop === marker.id ? ' is-current' : ''}`} style={markerStyle} onPointerEnter={() => { cancelScheduledClose(); setOpenLocation(marker.id) }} onPointerLeave={scheduleClose} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) scheduleClose() }}>
      <button type="button" className="cobe-globe__hitbox" aria-label={`${t('Ver empresas en')} ${t(marker.label)}`} aria-expanded={isOpen} onFocus={() => { cancelScheduledClose(); setOpenLocation(marker.id) }} onClick={event => toggleMarker(event, marker.id)}><span className="cobe-globe__dot" /></button>
      {isOpen && <div className="cobe-globe__popover" role={isAuto ? 'group' : 'dialog'} aria-label={`${t('Empresas en')} ${t(marker.label)}`} onPointerEnter={cancelScheduledClose} onPointerLeave={scheduleClose}><p>{t(marker.label)}</p>{marker.companies.map(company => <a key={company.name} href={company.url} target="_blank" rel="noopener noreferrer" onClick={closePopover}>{company.name}<ExternalIcon /></a>)}</div>}
    </div>
  }

  return <div ref={rootRef} className={`cobe-globe${status === 'ready' ? ' is-ready' : ''}${status === 'fallback' ? ' is-static' : ''}`} aria-busy={status === 'loading'} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag} onPointerEnter={event => { if (event.pointerType === 'mouse') hoverRef.current = true }} onPointerLeave={event => { if (event.pointerType === 'mouse') { hoverRef.current = false; markInteraction(event); finishDrag(event) } }} onFocus={() => { focusRef.current = true }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) { focusRef.current = false; markInteraction(event) } }} onKeyDown={moveWithKeyboard}>
    <canvas ref={canvasRef} className="cobe-globe__canvas" aria-label={t('Globo con ubicaciones de experiencia profesional')} aria-description={t('Arrastra para rotar')} tabIndex={status === 'fallback' ? -1 : 0} hidden={status === 'fallback'} />
    {status === 'loading' && <p className="cobe-globe__status" role="status">{t('Cargando globo interactivo')}</p>}
    {status === 'ready' && projectedMarkers.map(marker => {
      const { projection } = marker
      return renderMarker(marker, {
        '--fallback-left': `${projection.x * 100}%`,
        '--fallback-top': `${projection.y * 100}%`,
        '--fallback-visible': projection.visible ? 1 : 0,
        positionAnchor: `--cobe-${marker.id}`,
        opacity: `var(--cobe-visible-${marker.id}, var(--fallback-visible))`,
        pointerEvents: projection.visible ? 'auto' : 'none',
      })
    })}
    {status === 'fallback' && <div className="cobe-globe__static">
      <div className="cobe-globe__static-square">
        <img className="cobe-globe__poster" src={globePoster} alt="" width="1000" height="1000" decoding="async" draggable="false" />
        {staticMarkers.filter(marker => marker.projection.visible).map(marker => renderMarker(marker, {
          left: `${50 + (marker.projection.x * 2 - 1) * GLOBE_RADIUS}%`,
          top: `${50 + (marker.projection.y * 2 - 1) * GLOBE_RADIUS}%`,
        }, ' cobe-globe__marker--static'))}
      </div>
    </div>}
    <nav className="cobe-globe__fallback-links" aria-label={t('Enlaces de empresas')}>
      {MARKERS.flatMap(marker => marker.companies.map(company => <a key={`${marker.id}-${company.name}`} href={company.url} target="_blank" rel="noopener noreferrer">{company.name} — {t(marker.label)}<ExternalIcon /></a>))}
    </nav>
  </div>
}

export default CobeGlobe
