import { Container } from 'react-bootstrap'
import CobeGlobe from './CobeGlobe.jsx'
import InternalLink from './InternalLink.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './Hero.css'

function Hero() {
  const { t } = useLanguage()

  return <section id="top" className="portfolio-hero portfolio-hero--globe" aria-labelledby="hero-title">
    <Container fluid="xl" className="portfolio-hero__container globe-hero__container">
      <div className="globe-hero__copy">
        <h1 id="hero-title" className="portfolio-hero__title" data-reveal>{t('Diseño experiencias digitales simples, útiles y con intención.')}</h1>
        <p className="portfolio-hero__intro" data-reveal style={{ '--reveal-delay': '90ms' }}>{t('Diseñador interactivo que transforma necesidades complejas en soluciones intuitivas y elegantes.')}</p>
        <div data-reveal style={{ '--reveal-delay': '170ms' }}><InternalLink className="portfolio-hero__link" to="/#projects">{t('Ver proyectos')} <span className="portfolio-hero__link-arrow" aria-hidden="true">→</span></InternalLink></div>
      </div>
      <div className="globe-hero__stage" data-reveal style={{ '--reveal-delay': '120ms' }}>
        <div className="globe-hero__frame"><CobeGlobe t={t} /></div>
        <div className="globe-hero__context">
          <h2 className="globe-hero__context-title">{t('Proyectos por ciudad')}</h2>
          <p className="globe-hero__context-copy">{t('Explora dónde he trabajado')}</p>
        </div>
      </div>
    </Container>
  </section>
}

export default Hero
