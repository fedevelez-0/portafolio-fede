import { useEffect, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import FeaturedProjectCard from './FeaturedProjectCard.jsx'
import featuredProjects from './featuredProjects.js'
import { attachProjectCarousel, getSlidePosition } from '../projectCarousel.js'
import { navigate } from '../navigation.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './Projects.css'

// Avance automático: tiempo suficiente para leer la tarjeta activa.
const AUTOPLAY_MS = 7000
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Projects({ projects = featuredProjects }) {
  const { language, t } = useLanguage()
  const carouselRef = useRef(null)
  const controlsRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const hasMultiple = projects.length > 1
  // El usuario puede pausar; además se detiene con hover, foco, fuera de pantalla o movimiento reducido.
  const [isAutoplayOn, setIsAutoplayOn] = useState(() => !prefersReducedMotion())
  const [isHeld, setIsHeld] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef(null)
  const isRunning = hasMultiple && isAutoplayOn && !isHeld && isInView

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isRunning) return undefined
    const timer = window.setTimeout(() => controlsRef.current?.next(), AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [isRunning, activeIndex])

  useEffect(() => {
    if (!carouselRef.current || !hasMultiple) return undefined
    const carousel = attachProjectCarousel(carouselRef.current, projects.length, setActiveIndex)
    controlsRef.current = carousel
    return () => {
      carousel.destroy()
      controlsRef.current = null
    }
  }, [projects.length, hasMultiple])

  if (!projects.length) return null

  const goTo = index => controlsRef.current?.goTo(index)

  return (
    <section
      id="work"
      ref={sectionRef}
      className="projects section-anchor"
      aria-labelledby="projects-title"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setIsHeld(true) }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setIsHeld(false) }}
      onFocus={() => setIsHeld(true)}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setIsHeld(false) }}
    >
      <Container id="projects" fluid="xl" className="projects__container section-anchor">
        <div className="projects__intro" data-reveal>
          <h2 id="projects-title" className="section-label section-label--section">{t('Proyectos')}</h2>
        </div>
        <div
          id="featured-projects-track"
          data-reveal
          style={{ '--reveal-delay': '80ms' }}
          ref={carouselRef}
          className={`projects__stage${hasMultiple ? ' projects__stage--multiple' : ''}`}
          role="region"
          aria-roledescription={hasMultiple ? t('carrusel') : undefined}
          aria-label={t('Proyectos destacados')}
          aria-describedby={hasMultiple ? 'projects-carousel-hint' : undefined}
          tabIndex={hasMultiple ? 0 : undefined}
        >
          {projects.map((project, index) => {
            const position = getSlidePosition(index, activeIndex, projects.length)
            const isActive = position === 'active'
            return (
              <div className={`projects__slide projects__slide--${position}`} key={project.id} aria-hidden={position === 'far'}>
                <FeaturedProjectCard
                  project={project}
                  index={index}
                  total={projects.length}
                  isActive={isActive}
                  onSelect={goTo}
                  onActivate={() => project.href && navigate(project.href)}
                />
              </div>
            )
          })}
          {hasMultiple && (
            <div className="projects__stage-controls" aria-label={t('Controles del carrusel')}>
              <button type="button" className="projects__arrow-control projects__arrow-control--previous projects__stage-control projects__stage-control--previous" aria-label={t('Proyecto anterior')} aria-controls="featured-projects-track" onClick={() => controlsRef.current?.previous()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></svg></button>
              <button type="button" className="projects__arrow-control projects__arrow-control--next projects__stage-control projects__stage-control--next" aria-label={t('Proyecto siguiente')} aria-controls="featured-projects-track" onClick={() => controlsRef.current?.next()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></button>
            </div>
          )}
        </div>
        {hasMultiple && (
          <p className="visually-hidden" id="projects-carousel-hint">
            {t('Arrastra, desliza, usa la rueda sobre el proyecto activo o las flechas del teclado para explorar los proyectos.')}
          </p>
        )}
        <div className="projects__navigation" data-reveal style={{ '--reveal-delay': '140ms' }}>
          <div className="projects__meta">
            <div className={`projects__autoplay${hasMultiple ? '' : ' d-none'}`}>
              <div className="projects__progress" aria-hidden="true">
                {projects.map((project, index) => (
                  <span className={index === activeIndex ? 'is-active' : ''} key={project.id}>
                    {index === activeIndex && isRunning && <span className="projects__progress-fill" style={{ animationDuration: `${AUTOPLAY_MS}ms` }} />}
                  </span>
                ))}
              </div>
              {hasMultiple && (
                <button
                  type="button"
                  className="projects__autoplay-toggle"
                  aria-pressed={!isAutoplayOn}
                  aria-label={isAutoplayOn
                    ? (language === 'en' ? 'Pause automatic carousel' : 'Pausar carrusel automático')
                    : (language === 'en' ? 'Play automatic carousel' : 'Reanudar carrusel automático')}
                  onClick={() => setIsAutoplayOn(current => !current)}
                >
                  {isAutoplayOn
                    ? <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5 3.5v9M11 3.5v9" /></svg>
                    : <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5 3.5 12 8l-7 4.5Z" /></svg>}
                </button>
              )}
            </div>
          </div>
          <div className="projects__mobile-controls">
            {hasMultiple && (
              <>
                <button type="button" className="projects__arrow-control projects__arrow-control--previous" aria-label={t('Proyecto anterior')} aria-controls="featured-projects-track" onClick={() => controlsRef.current?.previous()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></svg></button>
                <button type="button" className="projects__arrow-control projects__arrow-control--next" aria-label={t('Proyecto siguiente')} aria-controls="featured-projects-track" onClick={() => controlsRef.current?.next()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></button>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Projects
