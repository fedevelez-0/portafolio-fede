import { Col, Container, Row } from 'react-bootstrap'
import ActionPill from './ActionPill.jsx'
import ProjectPath from './ProjectPath.jsx'
import SinBriefDesktopCarousel from './SinBriefDesktopCarousel.jsx'
import screenInicio from '../assets/images/sinbrief-screens/sinbrief-01-inicio.png'
import screenSelector from '../assets/images/sinbrief-screens/sinbrief-02-selector.png'
import screenProjects from '../assets/images/sinbrief-screens/sinbrief-03-proyectos.png'
import screenGolf from '../assets/images/sinbrief-screens/sinbrief-04-golf-anywhere.png'
import screenCameraInstructions from '../assets/images/sinbrief-screens/sinbrief-05-instrucciones-camara.png'
import screenServices from '../assets/images/sinbrief-screens/sinbrief-06-servicios.png'
import screenQuote from '../assets/images/sinbrief-screens/sinbrief-07-cotizacion.png'
import screenAbout from '../assets/images/sinbrief-screens/sinbrief-08-nosotros.png'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './ProjectSH.css'

const projectSections = [
  { label: 'Problema', text: 'Las marcas interesadas en servicios audiovisuales suelen tener dudas sobre el alcance, el proceso y los costos. Un portafolio tradicional demuestra calidad, pero no siempre ayuda a entender qué contratar ni permite estimar una inversión antes de contactar al equipo.' },
  { label: 'Solución', text: 'SinBrief convierte el primer contacto en una experiencia interactiva que combina portafolio, selector por intención, catálogo de servicios y cotización orientativa. Así, cada marca puede explorar, entender la oferta y preparar su solicitud con mayor contexto.' },
  { label: 'Rol', text: 'Investigación UX · estrategia de producto · arquitectura de información · diseño UX/UI · diseño de interacción · desarrollo frontend en React.' },
]

const sinBriefScreens = [
  { src: screenInicio, label: 'Inicio', alt: 'Página de inicio de SinBrief con el hero audiovisual.' },
  { src: screenSelector, label: 'Selector por intención', alt: 'Selector de SinBrief para elegir qué poner en escena.' },
  { src: screenProjects, label: 'Proyectos', alt: 'Página de proyectos de SinBrief con Golf Anywhere destacado.' },
  { src: screenGolf, label: 'Golf Anywhere', alt: 'Portafolio interactivo Golf Anywhere mostrado dentro de una cámara.' },
  { src: screenCameraInstructions, label: 'Instrucciones de cámara', alt: 'Modal de instrucciones para controlar la cámara del portafolio interactivo.' },
  { src: screenServices, label: 'Servicios', alt: 'Catálogo de servicios de video de SinBrief.' },
  { src: screenQuote, label: 'Cotización orientativa', alt: 'Detalle de cotización de SinBrief con alcance y adicionales.' },
  { src: screenAbout, label: 'Nosotros', alt: 'Página Nosotros de SinBrief con los dos socios de la agencia.' },
]

function ProjectSinBrief() {
  const { t } = useLanguage()
  return (
    <main id="main-content" className="sh-project">
      <Container fluid="xl" className="sh-project__container">
        <ProjectPath current="project" projectName="SinBrief" projectHref="/projects/sinbrief" />
        <header className="sh-project__header">
          <h1 className="visually-hidden">SinBrief</h1>
          <p className="sh-project__scope">UX/UI · Product Design · Frontend · React</p>
        </header>
        <Row className="sh-project__main gy-5">
          <Col lg={7}><SinBriefDesktopCarousel screens={sinBriefScreens.map(screen => ({ ...screen, label: t(screen.label), alt: t(screen.alt) }))} /></Col>
          <Col lg={5}>
            <div className="sh-project__summary">
              <div className="sh-project__actions">
                <ActionPill to="/projects/sinbrief/case-study" arrow="→">{t('Ver caso de estudio')}</ActionPill>
                <ActionPill href="https://sinbrief.web.app/" target="_blank" rel="noopener noreferrer">{t('Visitar sitio web')}</ActionPill>
              </div>
              {projectSections.map(({ label, text }) => (
                <section className="sh-project__summary-item" key={label}>
                  <h2 className="section-label">{t(label)}</h2><p>{t(text)}</p>
                </section>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  )
}

export default ProjectSinBrief
