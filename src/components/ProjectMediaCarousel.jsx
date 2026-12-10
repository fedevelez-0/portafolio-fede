import { useEffect, useState } from 'react'
import './ProjectMediaCarousel.css'

const screenPositions = [0, 8.29, 17.45, 25.71, 33.96, 42.21, 50.46]
const getPrefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function ProjectMediaCarousel({ media }) {
  const activeMedia = media[0]
  const [activeScreen, setActiveScreen] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getPrefersReducedMotion)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setPrefersReducedMotion(motionQuery.matches)
    motionQuery.addEventListener('change', updateMotionPreference)
    return () => motionQuery.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return undefined
    const timeoutId = window.setTimeout(() => {
      setActiveScreen((currentScreen) => (currentScreen + 1) % screenPositions.length)
    }, 3600)

    return () => window.clearTimeout(timeoutId)
  }, [activeScreen, isPaused, prefersReducedMotion])

  const showNextScreen = () => {
    setIsPaused(true)
    setActiveScreen((currentScreen) => (currentScreen + 1) % screenPositions.length)
  }

  if (!activeMedia) return <p className="project-media__empty">Las pantallas del proyecto estarán disponibles próximamente.</p>

  return (
    <div className="project-media project-media--single" role="group" aria-label="Recorrido visual de SH">
      <button type="button" className="project-media__stage project-media__stage--phone" aria-label={`Cambiar a la siguiente pantalla. Pantalla ${activeScreen + 1} de ${screenPositions.length}.${isPaused ? ' La reproducción automática está en pausa.' : ''}`} onClick={showNextScreen}>
        <div className="project-media__screen-flow" role="img" aria-label={activeMedia.alt} style={{ '--screen-flow': `url(${activeMedia.src})`, '--screen-position': `${screenPositions[activeScreen]}%` }} />
      </button>
      <p className="visually-hidden">Haz clic en el teléfono para avanzar por las pantallas.{isPaused || prefersReducedMotion ? ' La reproducción automática está detenida.' : ' También cambian automáticamente.'}</p>
    </div>
  )
}

export default ProjectMediaCarousel
