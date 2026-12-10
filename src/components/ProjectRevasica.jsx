import { Col, Container, Row } from 'react-bootstrap'
import ActionPill from './ActionPill.jsx'
import ProjectPath from './ProjectPath.jsx'
import SinBriefDesktopCarousel from './SinBriefDesktopCarousel.jsx'
import screenHero from '../assets/images/revasica-screens/revasica-01-hero.png'
import screenBestSellers from '../assets/images/revasica-screens/revasica-02-mas-vendidos.png'
import screenCategories from '../assets/images/revasica-screens/revasica-03-categorias.png'
import screenOutfit from '../assets/images/revasica-screens/revasica-04-outfit.png'
import screenNavigation from '../assets/images/revasica-screens/revasica-05-navegacion.png'
import screenStore from '../assets/images/revasica-screens/revasica-06-tienda.png'
import screenCart from '../assets/images/revasica-screens/revasica-07-carrito.png'
import screenFooter from '../assets/images/revasica-screens/revasica-08-footer.png'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './ProjectSH.css'

const projectSections = [
  { label: 'Problema', text: 'REVÁSICA ya contaba con una tienda online desarrollada en WordPress, pero la experiencia no respondía a las expectativas del cliente. Además del rediseño visual, necesitaba una solución que simplificara la administración del comercio sin limitar la personalización de la experiencia de compra.' },
  { label: 'Solución', text: 'Se planteó una nueva experiencia e-commerce con una dirección visual editorial y minimalista, navegación por categorías y una interfaz responsive. Para responder a las necesidades de administración y personalización, se eligió una arquitectura Shopify Headless con un frontend independiente desarrollado en Astro.' },
  { label: 'Rol', text: 'Rediseño UX/UI, arquitectura de información, dirección visual de interfaces, diseño responsive, definición de arquitectura headless y desarrollo frontend con Astro.' },
]

const revasicaScreens = [
  { src: screenHero, label: 'Hero editorial', alt: 'Inicio provisional de REVÁSICA con fotografía editorial monocromática y la identidad de la marca.' },
  { src: screenBestSellers, label: 'Más vendidos', alt: 'Sección provisional de más vendidos de REVÁSICA con tarjetas de producto de demostración.' },
  { src: screenCategories, label: 'Categorías', alt: 'Sección Hombre y Mujer de REVÁSICA con fotografía editorial.' },
  { src: screenOutfit, label: 'Elige tu outfit', alt: 'Sección Elige tu outfit de REVÁSICA con cinco siluetas de prendas.' },
  { src: screenNavigation, label: 'Navegación por colecciones', alt: 'Estado de navegación de REVÁSICA con categorías Hombre y Mujer.' },
  { src: screenStore, label: 'Tienda', alt: 'Catálogo provisional de REVÁSICA con tarjetas, precios y variantes de demostración.' },
  { src: screenCart, label: 'Carrito lateral', alt: 'Estado del carrito lateral de REVÁSICA mostrado sobre el hero editorial.' },
  { src: screenFooter, label: 'Footer', alt: 'Footer de REVÁSICA con información, contacto y redes.' },
]

function ProjectRevasica() {
  const { t } = useLanguage()
  return (
    <main id="main-content" className="sh-project">
      <Container fluid="xl" className="sh-project__container">
        <ProjectPath current="project" projectName="REVÁSICA" projectHref="/projects/revasica" />
        <header className="sh-project__header">
          <h1 className="visually-hidden">REVÁSICA</h1>
          <p className="sh-project__scope">UX/UI · E-commerce · Shopify Headless · Astro</p>
        </header>
        <Row className="sh-project__main gy-5">
          <Col lg={7}><SinBriefDesktopCarousel screens={revasicaScreens.map(screen => ({ ...screen, label: t(screen.label), alt: t(screen.alt) }))} projectName="REVÁSICA" showAddress={false} /></Col>
          <Col lg={5}>
            <div className="sh-project__summary">
              <div className="sh-project__actions">
                <ActionPill to="/projects/revasica/case-study" arrow="→">{t('Ver caso de estudio')}</ActionPill>
                <ActionPill href="https://master.revasica.pages.dev/" target="_blank" rel="noopener noreferrer">{t('Visitar sitio provisional')}</ActionPill>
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

export default ProjectRevasica
