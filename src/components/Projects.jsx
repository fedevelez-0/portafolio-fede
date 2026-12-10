import { useEffect, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import FeaturedProjectCard from './FeaturedProjectCard.jsx'
import featuredProjects from './featuredProjects.js'
import { attachProjectCarousel, getSlidePosition } from '../projectCarousel.js'
import { navigate } from '../navigation.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './Projects.css'

function Projects({ projects = featuredProjects }) {
  const { t } = useLanguage()
  const carouselRef = useRef(null)
  const controlsRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const hasMultiple = projects.length > 1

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
    <section id="work" className="projects section-anchor" aria-labelledby="projects-title">
      <Container id="projects" fluid="xl" className="projects__container section-anchor">
        <div className="projects__intro">
          <h2 id="projects-title" className="section-label section-label--section">{t('Proyectos')}</h2>
        </div>
        <div
          id="featured-projects-track"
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
        <div className="projects__navigation">
          <div className="projects__meta">
            <div className="projects__progress" aria-hidden="true">
              {projects.map((project, index) => <span className={index === activeIndex ? 'is-active' : ''} key={project.id} />)}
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
