import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import ParticleFooter from './components/ParticleFooter.jsx'
import InternalLink from './components/InternalLink.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import IntroCurtain from './components/IntroCurtain.jsx'
import { useLanguage } from './i18n/LanguageContext.jsx'
import { lazy, Suspense, useEffect, useSyncExternalStore } from 'react'
import { getLocationSnapshot, subscribeToNavigation } from './navigation.js'
import './App.css'

const ProjectSH = lazy(() => import('./components/ProjectSH.jsx'))
const ProjectMatcha = lazy(() => import('./components/ProjectMatcha.jsx'))
const ProjectSinBrief = lazy(() => import('./components/ProjectSinBrief.jsx'))
const ProjectRevasica = lazy(() => import('./components/ProjectRevasica.jsx'))
const CaseStudy = lazy(() => import('./components/CaseStudy.jsx'))
const MatchaCaseStudy = lazy(() => import('./components/MatchaCaseStudy.jsx'))
const SinBriefCaseStudy = lazy(() => import('./components/SinBriefCaseStudy.jsx'))
const RevasicaCaseStudy = lazy(() => import('./components/RevasicaCaseStudy.jsx'))
const HowIWork = lazy(() => import('./components/HowIWork.jsx'))

function App() {
  const { language, t } = useLanguage()
  const location = useSyncExternalStore(subscribeToNavigation, getLocationSnapshot, getLocationSnapshot)
  const pathname = location.pathname.replace(/\/$/, '') || '/'
  const isProjectPage = pathname === '/projects/sh'
  const isMatchaProjectPage = pathname === '/projects/the-matcha'
  const isSinBriefProjectPage = pathname === '/projects/sinbrief'
  const isRevasicaProjectPage = pathname === '/projects/revasica'
  const isCaseStudyPage = pathname === '/projects/sh/case-study'
  const isMatchaCaseStudyPage = pathname === '/projects/the-matcha/case-study'
  const isSinBriefCaseStudyPage = pathname === '/projects/sinbrief/case-study'
  const isRevasicaCaseStudyPage = pathname === '/projects/revasica/case-study'
  const isHomePage = pathname === '/'
  const isHowIWorkPage = pathname === '/como-trabajo' || pathname === '/how-i-work'
  const title = isHowIWorkPage ? `${language === 'en' ? 'How I work' : 'Cómo trabajo'} | Federico Vélez`
    : isProjectPage ? `SH — ${language === 'en' ? 'Home Services' : 'Servicios para Hogares'} | Federico Vélez`
    : isMatchaProjectPage ? 'THE MATCHA | Federico Vélez'
      : isSinBriefProjectPage ? 'SinBrief | Federico Vélez'
      : isRevasicaProjectPage ? 'REVÁSICA | Federico Vélez'
      : isMatchaCaseStudyPage ? `${t('Caso de estudio')} THE MATCHA · UX/UI | Federico Vélez`
        : isSinBriefCaseStudyPage ? `${t('Caso de estudio')} SinBrief · UX/UI | Federico Vélez`
        : isRevasicaCaseStudyPage ? `${t('Caso de estudio')} REVÁSICA · UX/UI | Federico Vélez`
      : isCaseStudyPage ? `${t('Caso de estudio')} SH · UX/UI | Federico Vélez`
      : isHomePage ? `Federico Vélez | ${language === 'en' ? 'Interactive UX/UI Designer' : 'Diseñador interactivo UX/UI'}` : `${language === 'en' ? 'Page not found' : 'Página no encontrada'} | Federico Vélez`
  const description = isHowIWorkPage
    ? language === 'en' ? 'Process, audits and stack of Federico Vélez: UX/UI design and AI-assisted frontend development, from idea to production.' : 'Proceso, auditorías y stack de Federico Vélez: diseño UX/UI y desarrollo frontend asistido por IA, de la idea a producción.'
    : isProjectPage || isCaseStudyPage
    ? language === 'en' ? 'SH — Home Services: a conceptual UX/UI project by Federico Vélez exploring information architecture and responsive design.' : 'SH — Servicios para Hogares: proyecto conceptual de UX/UI, arquitectura de información y diseño responsive de Federico Vélez.'
    : isMatchaProjectPage || isMatchaCaseStudyPage
      ? language === 'en' ? 'THE MATCHA: branding, UX/UI, responsive e-commerce, and WordPress development by Federico Vélez.' : 'THE MATCHA: branding, UX/UI, e-commerce responsive y desarrollo WordPress de Federico Vélez.'
      : isSinBriefProjectPage || isSinBriefCaseStudyPage
        ? language === 'en' ? 'SinBrief UX/UI Case Study: an interactive portfolio, service exploration, and indicative quoting for an audiovisual agency.' : 'Caso de estudio UX/UI de SinBrief: portafolio interactivo, exploración de servicios y cotización orientativa para una agencia audiovisual.'
        : isRevasicaProjectPage || isRevasicaCaseStudyPage
          ? language === 'en' ? 'REVÁSICA: an e-commerce UX/UI redesign with Astro and a Shopify Headless architecture in development.' : 'REVÁSICA: rediseño UX/UI de e-commerce con Astro y una arquitectura Shopify Headless en desarrollo.'
      : language === 'en' ? 'Federico Vélez’s portfolio: an interactive designer specializing in UX/UI, interaction, and visual systems.' : 'Portafolio de Federico Vélez, diseñador interactivo especializado en UX/UI, interacción y sistemas visuales.'

  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'en' ? 'en_US' : 'es_CO')
  }, [title, description, language])

  return (
    <>
      <a className="skip-link" href="#main-content">{t('Saltar al contenido principal')}</a>
      <Header pathname={pathname} />
      <Suspense fallback={<main id="main-content" className="route-message" aria-busy="true"><p role="status">{t('Cargando proyecto…')}</p></main>}>
      {isHowIWorkPage ? <HowIWork /> : isProjectPage ? <ProjectSH /> : isMatchaProjectPage ? <ProjectMatcha /> : isSinBriefProjectPage ? <ProjectSinBrief /> : isRevasicaProjectPage ? <ProjectRevasica /> : isCaseStudyPage ? <CaseStudy /> : isMatchaCaseStudyPage ? <MatchaCaseStudy /> : isSinBriefCaseStudyPage ? <SinBriefCaseStudy /> : isRevasicaCaseStudyPage ? <RevasicaCaseStudy /> : isHomePage ? (
        <main id="main-content">
          <Hero />
          <Projects />
          <About />
          <Contact />
          <ParticleFooter />
        </main>
      ) : <main id="main-content" className="route-message"><p className="section-label">404</p><h1>{t('Esta página no existe')}</h1><p>{t('Puedes volver al inicio para explorar los proyectos.')}</p><InternalLink to="/">{t('Volver al inicio →')}</InternalLink></main>}
      </Suspense>
      <ScrollManager />
      <IntroCurtain />
    </>
  )
}

export default App
