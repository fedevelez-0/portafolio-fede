import { Col, Container, Row } from 'react-bootstrap'
import ActionPill from './ActionPill.jsx'
import MatchaPhoneCarousel from './MatchaPhoneCarousel.jsx'
import ProjectPath from './ProjectPath.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './ProjectSH.css'

const projectSections = [
  { label: 'Problema', text: 'Comprar matcha online exige entender rápidamente su calidad, origen, preparación y valor. En una categoría todavía poco familiar, la falta de contexto genera incertidumbre y hace que la decisión termine reduciéndose únicamente al precio.' },
  { label: 'Solución', text: 'THE MATCHA combina una experiencia editorial con un e-commerce directo: la home educa y construye confianza, mientras producto y tienda mantienen una ruta corta y clara hacia la compra.' },
  { label: 'Rol', text: 'Co-founder · investigación y estrategia · branding · UX/UI · prototipado · desarrollo WordPress.' },
]

function ProjectMatcha() {
  const { t } = useLanguage()
  return (
    <main id="main-content" className="sh-project">
      <Container fluid="xl" className="sh-project__container">
        <ProjectPath current="project" projectName="THE MATCHA" projectHref="/projects/the-matcha" />
        <header className="sh-project__header">
          <h1 className="visually-hidden">THE MATCHA</h1>
          <p className="sh-project__scope">Branding · UX/UI · E-commerce · WordPress</p>
        </header>
        <Row className="sh-project__main gy-5">
          <Col lg={7}><MatchaPhoneCarousel /></Col>
          <Col lg={5}>
            <div className="sh-project__summary">
              <div className="sh-project__actions">
                <ActionPill to="/projects/the-matcha/case-study" arrow="→">{t('Ver caso de estudio')}</ActionPill>
                <ActionPill href="https://www.figma.com/design/IV8BvUqL2CkR7hS3RHvR49/THE-MATCHA?node-id=115-2&p=f&t=jOhCp2ZpiR9S0Pz5-0" target="_blank" rel="noopener noreferrer">{t('Ver diseño en Figma')}</ActionPill>
                <ActionPill href="https://thematchacol.com/" target="_blank" rel="noopener noreferrer">{t('Visitar sitio web')}</ActionPill>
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

export default ProjectMatcha
