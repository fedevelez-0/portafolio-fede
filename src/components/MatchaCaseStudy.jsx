import { useState } from 'react'
import { Container } from 'react-bootstrap'
import ActionPill from './ActionPill.jsx'
import CaseStudyImagePreview from './CaseStudyImagePreview.jsx'
import ProjectPath from './ProjectPath.jsx'
import caseStudyPdf from '../assets/THE_MATCHA_Caso_de_Estudio_UX_UI_v2.pdf'
import caseStudyMockup from '../assets/images/the-matcha-case-study-mockup.png'
import matchaPattern from '../assets/images/the-matcha-pattern.png'
import matchaProduct from '../assets/images/the-matcha-product.webp'
import matchaTea from '../assets/images/the-matcha-tea.webp'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './CaseStudy.css'
import './MatchaCaseStudy.css'

const caseStudyFileName = 'THE_MATCHA_Caso_de_Estudio_UX_UI_v2.pdf'

const sections = [
  {
    id: 'matcha-reto', label: 'Comprender el reto', summary: 'Traducir una categoría poco familiar en una compra con contexto.', visual: matchaTea,
    title: 'La decisión necesita más que un precio',
    paragraphs: [
      'Comprar matcha online exige entender con rapidez qué se está comprando: calidad, origen, presentación, preparación y valor. Cuando la categoría aún no es cotidiana, la información dispersa añade incertidumbre y puede reducir la decisión únicamente al precio.',
      'El caso parte de una oportunidad concreta: presentar un producto premium de manera clara, cercana y confiable sin perder la precisión de su origen y sus atributos.',
    ],
  },
  {
    id: 'matcha-producto', label: 'Decisiones de producto', summary: 'Contenido editorial y comercio directo en un mismo recorrido.', visual: matchaProduct,
    title: 'Educar antes de pedir la compra',
    paragraphs: [
      'La home introduce el producto, su procedencia y sus beneficios; la tienda y la ficha de producto mantienen la decisión de compra a mano. La jerarquía busca que la información útil aparezca antes de solicitar una acción.',
      'La navegación separa con claridad inicio, tienda, historia de marca, contacto y blog para que cada intención tenga una entrada reconocible.',
    ],
    items: ['Producto y origen explicados en lenguaje directo.', 'Llamados a la acción visibles hacia la compra.', 'Información de presentación, preparación y envío junto a la propuesta de valor.'],
  },
  {
    id: 'matcha-arquitectura', label: 'Arquitectura de interfaz', summary: 'Un recorrido que conecta descubrimiento, producto y compra.', visual: matchaPattern,
    title: 'De conocer el matcha a elegirlo',
    paragraphs: [
      'La experiencia organiza el contenido en capas: primero la propuesta principal, después el contexto educativo, los beneficios, la información del producto y finalmente el acceso a la compra o al contacto.',
      'En móvil, esta secuencia conserva una lectura vertical y acciones de compra identificables. La interfaz evita convertir cada explicación en un desvío innecesario.',
    ],
    ordered: true,
    items: ['Descubrir la propuesta y el producto.', 'Entender origen, atributos y formas de consumo.', 'Revisar el producto disponible.', 'Avanzar a compra o resolver una duda desde contacto.'],
  },
  {
    id: 'matcha-identidad', label: 'Identidad visual y marca', summary: 'Un sistema sobrio que deja que el producto y el verde matcha hablen.', visual: matchaTea,
    title: 'Una presencia orgánica y premium',
    paragraphs: [
      'La identidad combina una paleta de verdes naturales, neutros cálidos y fotografía de producto para asociar la marca con origen, cuidado y bienestar. El sistema se aplica en navegación, llamados a la acción, fondos y piezas de producto.',
      'La dirección visual evita recargar la interfaz: la marca acompaña la lectura y el empaque funciona como uno de los principales activos de reconocimiento.',
    ],
  },
  {
    id: 'matcha-commerce', label: 'Sistema e-commerce', summary: 'La tienda hace visible precio, disponibilidad y detalle de producto.', visual: matchaProduct,
    title: 'Información comercial sin perder claridad',
    paragraphs: [
      'La experiencia de tienda concentra el producto disponible, su precio y el acceso a la ficha detallada. En la página de producto se reúne la descripción, las características y las señales necesarias para decidir si corresponde a la necesidad de la persona.',
      'El diseño prioriza que el acceso a compra sea reconocible sin ocultar la información que justifica el producto.',
    ],
  },
  {
    id: 'matcha-implementacion', label: 'Implementación y aprendizaje', summary: 'Del concepto de marca a un sitio publicado en WordPress.', visual: matchaPattern,
    title: 'Una práctica end-to-end',
    paragraphs: [
      'El alcance reúne co-fundación, investigación y estrategia, branding, UX/UI, prototipado e implementación en WordPress. El resultado publicado materializa esa conexión entre la estrategia de marca y una ruta funcional de e-commerce.',
      'Este caso no presenta métricas de negocio o usabilidad como resultados medidos. El siguiente paso responsable sería validar comprensión del producto, claridad de la compra y fricciones del recorrido con personas usuarias.',
    ],
  },
]

function MatchaCaseStudy() {
  const { t } = useLanguage()
  const [expandedSection, setExpandedSection] = useState(null)
  const [showDocument, setShowDocument] = useState(false)
  return (
    <main id="main-content" className="sh-case-study matcha-case-study">
      <Container fluid="xl" className="sh-case-study__container">
        <ProjectPath current="case-study" projectName="THE MATCHA" projectHref="/projects/the-matcha" />
        <header className="sh-case-study__header">
          <div className="sh-case-study__header-copy">
            <h1>{t('Caso de estudio UX/UI')}</h1>
            <p className="sh-case-study__intro">{t('De oportunidad de mercado y estrategia a branding, e-commerce y desarrollo WordPress.')}</p>
            <div className="sh-case-study__actions">
              <ActionPill href={caseStudyPdf} target="_blank" rel="noopener noreferrer" icon={<span className="action-pill__badge">PDF</span>}>{t('Abrir PDF')}</ActionPill>
              <ActionPill href={caseStudyPdf} download={caseStudyFileName} icon={<span className="action-pill__badge">PDF</span>}>{t('Descargar PDF')}</ActionPill>
            </div>
          </div>
          <CaseStudyImagePreview image={caseStudyMockup} alt={t('Mockup del caso de estudio de THE MATCHA con el proceso UX/UI, diseño de interfaz e identidad visual.')} label={t('Ampliar mockup resumen del caso de estudio de THE MATCHA')} note={t('Resumen visual del proceso y sistema de diseño de THE MATCHA. La franja de resultados no se muestra en este preview porque no hay métricas verificadas en el caso.')} />
        </header>

        <dl className="sh-case-study__facts">
          <div><dt className="section-label">{t('Rol')}</dt><dd>Co-founder · Product / Brand / UX/UI Designer</dd></div>
          <div><dt className="section-label">{t('Plataforma')}</dt><dd>{t('Web responsive + e-commerce')}</dd></div>
          <div><dt className="section-label">{t('Tecnología')}</dt><dd>WordPress</dd></div>
          <div><dt className="section-label">Website</dt><dd><a href="https://thematchacol.com/" target="_blank" rel="noopener noreferrer">thematchacol.com</a></dd></div>
        </dl>

        {sections.map(section => {
          const List = section.ordered ? 'ol' : 'ul'
          const isExpanded = expandedSection === section.id
          return (
            <section key={section.id} id={section.id} className={`sh-case-study__section section-anchor${isExpanded ? ' is-expanded' : ''}`} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>
                <button type="button" aria-controls={`${section.id}-content`} aria-expanded={isExpanded} onClick={() => setExpandedSection(isExpanded ? null : section.id)}>
                  <span className="sh-case-study__section-name">{t(section.label)}</span>
                  <span className="sh-case-study__section-summary">{t(section.summary)}</span>
                  <span className="sh-case-study__section-art" aria-hidden="true"><img src={section.visual} alt="" decoding="async" loading="lazy" fetchPriority="low" /></span>
                  <span className="sh-case-study__section-toggle" aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                </button>
              </h2>
              {isExpanded && <div id={`${section.id}-content`} className="sh-case-study__section-content">
                <h3>{t(section.title)}</h3>
                {section.paragraphs.map(paragraph => <p key={paragraph}>{t(paragraph)}</p>)}
                {section.items && <List>{section.items.map(item => <li key={item}>{t(item)}</li>)}</List>}
              </div>}
            </section>
          )
        })}

        <details className="sh-case-study__document" onToggle={event => setShowDocument(event.currentTarget.open)}>
          <summary>{t('Consultar el documento completo · PDF')}</summary>
          <p className="sh-case-study__document-note">{t('Para leer con mayor comodidad, ')}<a href={caseStudyPdf} target="_blank" rel="noopener noreferrer">{t('abre el PDF en una pestaña nueva')}</a>.</p>
          {showDocument && <div className="sh-case-study__viewer"><object data={`${caseStudyPdf}#view=FitH&navpanes=0`} type="application/pdf" title={`THE MATCHA · ${t('Caso de estudio UX/UI')}`}><div className="sh-case-study__fallback"><p>{t('Tu navegador no puede mostrar el PDF directamente.')}</p><a href={caseStudyPdf} target="_blank" rel="noopener noreferrer">{t('Abrir caso de estudio en PDF ')}<span aria-hidden="true">↗</span></a></div></object></div>}
        </details>
      </Container>
    </main>
  )
}

export default MatchaCaseStudy
