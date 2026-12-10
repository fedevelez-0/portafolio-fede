import { Col, Container, Row } from 'react-bootstrap'
import { useEffect, useState } from 'react'
import ActionPill from './ActionPill.jsx'
import CvDownloadMenu from './CvDownloadMenu.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './About.css'

const getPrefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function About() {
  const { language, t } = useLanguage()
  return (
    <section id="about" className="about section-anchor" aria-labelledby="about-title">
      <Container fluid="xl" className="about__container">
        <Row className="about__body gy-5">
          <Col lg={7}>
            <h2 id="about-title" className="section-label section-label--section">{t('Sobre mí')}</h2>
            <div className="about__narrative" data-reveal>
              <p className="about__intro">
                {t('Soy Federico Vélez, diseñador UX/UI y graduado de Diseño Interactivo en la Universidad EAFIT. Trabajo en la intersección entre experiencia de usuario, interfaces, comunicación visual y tecnología.')}
              </p>
              <p className="about__copy">
                {t('He desarrollado experiencias digitales, eCommerce, identidad visual, motion graphics y contenido interactivo, además de integrar inteligencia artificial generativa en procesos de diseño e ideación. Mi experiencia incluye trabajo con equipos multidisciplinarios en')} <a className="about__brand-link" href="https://invenergy.com/es" target="_blank" rel="noopener noreferrer"><img src="/images/invenergy-logo.svg" alt="Invenergy" /></a>{t(', en Chicago, y el desarrollo integral de marca y experiencia digital para')} <a className="about__brand-link about__brand-link--matcha" href="https://thematchacol.com/" target="_blank" rel="noopener noreferrer"><img src="/images/the-matcha-logo.svg" alt="The Matcha" /></a>.
              </p>
            </div>
            <div className="about__actions d-flex flex-wrap align-items-center" data-reveal style={{ '--reveal-delay': '100ms' }}>
              <CvDownloadMenu variant="about" />
              <ActionPill to="/como-trabajo">{language === 'en' ? 'How I work' : 'Cómo trabajo'}</ActionPill>
              <ActionPill
                href="https://www.linkedin.com/in/federico-velez-3997bb269/"
                target="_blank"
                rel="noopener noreferrer"
                icon={
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                }
              >
                LinkedIn
              </ActionPill>
            </div>
          </Col>

          <Col lg={4} className="about__sidebar ms-lg-auto" data-reveal style={{ '--reveal-delay': '160ms' }}>
            <div className="about__block">
              <p className="section-label about__block-label">{t('Especialidades')}</p>
              <ul className="about__specialties">
                <li>UX/UI &amp; Product Design</li>
                <li>Visual &amp; Motion Design</li>
                <li>Frontend &amp; AI</li>
              </ul>
            </div>
            <dl className="about__details">
              <div><dt className="section-label">{t('Base')}</dt><dd>Medellín, Colombia</dd></div>
              <div>
                <dt className="section-label">{t('Idiomas')}</dt>
                <dd>
                  <span className="about__language-list">
                    <span>{t('Español nativo')}</span>
                    <span className="about__language-divider" aria-hidden="true" />
                    <span>{t('Inglés C1')}</span>
                    <span className="about__language-divider" aria-hidden="true" />
                    <span>{t('Alemán B2')}</span>
                  </span>
                  <FlagPill />
                </dd>
              </div>
            </dl>
          </Col>
        </Row>

      </Container>
    </section>
  )
}

function FlagPill() {
  const [activeFlag, setActiveFlag] = useState(0)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getPrefersReducedMotion)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setPrefersReducedMotion(motionQuery.matches)
    motionQuery.addEventListener('change', updateMotionPreference)
    return () => motionQuery.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return undefined
    const intervalId = window.setInterval(() => {
      if (!document.hidden) setActiveFlag((currentFlag) => (currentFlag + 1) % 3)
    }, 1800)

    return () => window.clearInterval(intervalId)
  }, [prefersReducedMotion])

  return (
    <span className="flag-pill" aria-hidden="true">
      <span className={`flag-pill__flag flag-pill__flag--spain${activeFlag === 0 ? ' is-active' : ''}`} />
      <span className={`flag-pill__flag flag-pill__flag--usa${activeFlag === 1 ? ' is-active' : ''}`} />
      <span className={`flag-pill__flag flag-pill__flag--germany${activeFlag === 2 ? ' is-active' : ''}`} />
    </span>
  )
}

export default About
