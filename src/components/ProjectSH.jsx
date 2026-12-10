import { Col, Container, Row } from 'react-bootstrap'
import ActionPill from './ActionPill.jsx'
import ProjectMediaCarousel from './ProjectMediaCarousel.jsx'
import ProjectPath from './ProjectPath.jsx'
import projectMedia from './projectMedia.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './ProjectSH.css'

const projectSections = [
  {
    label: 'Problema',
    text: 'Encontrar un profesional para el hogar suele implicar buscar categorías, comparar opciones y confiar en información poco estructurada.',
  },
  {
    label: 'Solución',
    text: 'SH introduce un asistente guiado que permite explicar una necesidad con lenguaje natural, hacer preguntas contextuales y recomendar servicios y profesionales compatibles.',
  },
  {
    label: 'Rol',
    text: 'UX Research, arquitectura de información, flujos, wireframes, UI Design, prototipado y diseño responsive.',
  },
]

function ProjectSH() {
  const { t } = useLanguage()
  return (
    <main id="main-content" className="sh-project">
      <Container fluid="xl" className="sh-project__container">
        <ProjectPath current="project" />
        <header className="sh-project__header">
          <h1 className="visually-hidden">SH — Servicios para Hogares</h1>
          <p className="sh-project__scope">{t('Proyecto conceptual · Web responsive · MVP de extremo a extremo')}</p>
        </header>

        <Row className="sh-project__main gy-5">
          <Col lg={7}>
            <ProjectMediaCarousel media={projectMedia} />
          </Col>
          <Col lg={5}>
            <div className="sh-project__summary">
              <div className="sh-project__actions">
                <ActionPill to="/projects/sh/case-study" arrow="→">{t('Ver caso de estudio')}</ActionPill>
                <ActionPill href="https://www.figma.com/design/abobvqeUB0EOt3AxZNyiDG/SH-%E2%80%94-North-Star-UX-UI?node-id=1-2" target="_blank" rel="noopener noreferrer">{t('Ver diseño en Figma')}</ActionPill>
              </div>
              {projectSections.map(({ label, text }) => (
                <section className="sh-project__summary-item" key={label}>
                  <h2 className="section-label">{t(label)}</h2>
                  <p>{t(text)}</p>
                </section>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  )
}

export default ProjectSH
