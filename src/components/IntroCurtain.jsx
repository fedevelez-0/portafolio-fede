import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './IntroCurtain.css'

// Intro "cortina editorial": se muestra una vez por sesión, encima de la página
// (que ya está renderizada debajo). Es decorativa: aria-hidden y sin foco.
// Una palabra por panel: el corte de la cortina cae en el espacio entre ambas.
const FIRST_NAME = [...'Federico']
const LAST_NAME = [...'Vélez']
const SESSION_KEY = 'fv-intro-seen'
const LETTER_STEP_MS = 35
const LETTER_DURATION_MS = 500
// Stagger continuo, como una sola palabra: Vélez sigue justo después de Federico.
const LETTER_COUNT = FIRST_NAME.length + LAST_NAME.length
// Al terminar la última letra pasa directo a la apertura.
const ENTRY_DONE_MS = (LETTER_COUNT - 1) * LETTER_STEP_MS + LETTER_DURATION_MS
const SAFETY_OPEN_MS = 2000
// Debe coincidir con la duración de intro-curtain-open-* en IntroCurtain.css.
const OPEN_DURATION_MS = 720

function shouldShowIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1'
  } catch {
    return true
  }
}

// La palabra recorta sus letras (overflow: clip) para que suban desde debajo de su línea.
function CurtainWord({ letters, start, side }) {
  return <p className={`intro-curtain__name intro-curtain__name--${side}`}>
    <span className="intro-curtain__word">
      {letters.map((letter, index) => <span key={index} className="intro-curtain__char" style={{ '--delay': `${(start + index) * LETTER_STEP_MS}ms` }}>{letter}</span>)}
    </span>
  </p>
}

function IntroCurtain() {
  const [visible] = useState(shouldShowIntro)
  // 'enter' → letras; 'open' → paneles saliendo; 'done' → desmontada.
  const [phase, setPhase] = useState('enter')
  const phaseRef = useRef('enter')
  const active = visible && phase !== 'done'

  const open = () => {
    if (phaseRef.current !== 'enter') return
    phaseRef.current = 'open'
    // El hero entra mientras se abre la cortina.
    document.documentElement.classList.remove('intro-active')
    setPhase('open')
  }

  // Antes del primer pintado: ocultar las apariciones del hero y bloquear el scroll.
  useLayoutEffect(() => {
    if (!active) return undefined
    const root = document.documentElement
    const { body } = document
    const previous = { overflow: body.style.overflow, paddingRight: body.style.paddingRight }
    // Compensa el ancho de la barra de scroll para que la página no salte.
    const scrollbar = window.innerWidth - root.clientWidth
    if (phaseRef.current === 'enter') root.classList.add('intro-active')
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    try { window.sessionStorage.setItem(SESSION_KEY, '1') } catch { /* sin sessionStorage se muestra igual */ }
    return () => {
      root.classList.remove('intro-active')
      body.style.overflow = previous.overflow
      body.style.paddingRight = previous.paddingRight
    }
  }, [active])

  // Abre cuando terminó la entrada y cargaron las fuentes, o a los 2 s como tope.
  // useLayoutEffect: la cuenta empieza en el mismo cuadro en que aparece la cortina,
  // no después de que el globo termine de iniciar WebGL.
  useLayoutEffect(() => {
    if (!visible) return undefined
    let entryDone = false
    let fontsReady = !document.fonts
    let cancelled = false
    const tryOpen = () => { if (!cancelled && entryDone && fontsReady) open() }
    const entryTimer = setTimeout(() => { entryDone = true; tryOpen() }, ENTRY_DONE_MS)
    const safetyTimer = setTimeout(() => { if (!cancelled) open() }, SAFETY_OPEN_MS)
    document.fonts?.ready.then(() => { fontsReady = true; tryOpen() }, () => { fontsReady = true; tryOpen() })

    const skipOnKey = event => { if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') open() }
    document.addEventListener('keydown', skipOnKey)
    document.addEventListener('pointerdown', open)
    return () => {
      cancelled = true
      clearTimeout(entryTimer)
      clearTimeout(safetyTimer)
      document.removeEventListener('keydown', skipOnKey)
      document.removeEventListener('pointerdown', open)
    }
  }, [visible])

  // Desmonta al terminar la apertura (con respaldo por si no llega animationend).
  useEffect(() => {
    if (phase !== 'open') return undefined
    const timer = setTimeout(() => setPhase('done'), OPEN_DURATION_MS + 100)
    return () => clearTimeout(timer)
  }, [phase])

  if (!active) return null

  const finishOnPanel = event => {
    if (event.target === event.currentTarget && event.animationName === 'intro-curtain-open-left') setPhase('done')
  }

  // Cada panel es media pantalla (tela, movimiento y sombras) y lleva una sola palabra:
  // "Federico" pegado al centro por la izquierda y "Vélez" por la derecha. Ninguna letra se parte.
  return <div className={`intro-curtain${phase === 'open' ? ' is-opening' : ''}`} aria-hidden="true">
    <span className="intro-curtain__shade intro-curtain__shade--left" />
    <span className="intro-curtain__shade intro-curtain__shade--right" />
    <div className="intro-curtain__panel intro-curtain__panel--left" onAnimationEnd={finishOnPanel}>
      <CurtainWord letters={FIRST_NAME} start={0} side="left" />
    </div>
    <div className="intro-curtain__panel intro-curtain__panel--right">
      <CurtainWord letters={LAST_NAME} start={FIRST_NAME.length} side="right" />
    </div>
  </div>
}

export default IntroCurtain
