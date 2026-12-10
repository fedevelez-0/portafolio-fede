import { useState } from 'react'
import { Container } from 'react-bootstrap'
import ActionPill from './ActionPill.jsx'
import CaseStudyImagePreview from './CaseStudyImagePreview.jsx'
import ProjectPath from './ProjectPath.jsx'
import caseStudyPdf from '../assets/SinBrief_Caso_de_estudio_portafolio.pdf'
import onePage from '../assets/images/sinbrief-one-page.png'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './CaseStudy.css'

const caseStudyFileName = 'SinBrief_Caso_de_estudio_portafolio.pdf'

const sections = [
  { id: 'sinbrief-contexto', label: 'Contexto y problema', summary: 'Un portafolio audiovisual no siempre resuelve las dudas del primer contacto.', title: 'Hacer visible lo que sucede antes de contactar', paragraphs: ['Las marcas necesitaban entender alcance, procesos y costos antes de iniciar una conversación. Un portafolio tradicional puede demostrar calidad visual, pero deja abiertas preguntas sobre qué contratar, cómo funciona el proceso y qué inversión puede requerir.', 'SinBrief se planteó para construir claridad y confianza desde la exploración, sin sustituir la conversación con el equipo.'] },
  { id: 'sinbrief-investigacion', label: 'Investigación de usuarios', summary: 'Conversaciones y benchmark orientaron el problema de claridad y control.', title: 'La necesidad era verificar antes de avanzar', paragraphs: ['La investigación documentó cuatro conversaciones con negocios locales y un benchmark de Duende y Xmed Films. La evidencia señaló necesidades de claridad, control y evidencia para decidir.'], items: ['Arquetipo de decisión: El Verificador.', 'Necesidad de conocer oferta, proceso e inversión antes de contactar.', 'Referentes comparados: Duende y Xmed Films.'] },
  { id: 'sinbrief-pregunta', label: 'Pregunta de diseño', summary: 'Transformar incertidumbre inicial en exploración y confianza.', title: 'Una experiencia de primer contacto más comprensible', paragraphs: ['¿Cómo podríamos diseñar una experiencia interactiva de primer contacto que permita a las marcas entender el valor, los procesos y los costos de SinBrief mediante la exploración visual y una estimación presupuestal?', 'La pregunta orientó el recorrido desde la incertidumbre inicial hacia una conversación con más contexto.'] },
  { id: 'sinbrief-estrategia', label: 'Decisión estratégica', summary: 'Explorar antes de pedir datos o prometer un precio definitivo.', title: 'Claridad antes de la solicitud', paragraphs: ['La estrategia prioriza descubrir primero, hablar en el lenguaje de las necesidades de cada marca y estimar sin presentar un precio definitivo. El contacto sucede después de que la persona puede preparar una solicitud más contextualizada.'], items: ['Explorar primero.', 'Traducir necesidades a servicios.', 'Estimar de forma orientativa.', 'Contactar con una selección contextualizada.'] },
  { id: 'sinbrief-arquitectura', label: 'Arquitectura y recorrido', summary: 'Un flujo que conecta descubrimiento, selección y contacto.', title: 'Secciones autónomas y una cotización compartida', paragraphs: ['Inicio, Proyectos, Servicios, Nosotros y Contacto conservan propósitos claros. El panel de cotización funciona como una capa compartida que acompaña el recorrido sin convertirlo en un flujo rígido.'], ordered: true, items: ['Inicio.', 'Seleccionar una intención.', 'Explorar proyectos o servicios.', 'Añadir servicios.', 'Revisar cotización.', 'Contactar.'] },
  { id: 'sinbrief-selector', label: 'Inicio y selector por intención', summary: 'Las necesidades se convierten en puntos de partida comprensibles.', title: 'Empezar por lo que la marca quiere poner en escena', paragraphs: ['El selector organiza tres entradas: Mis productos, Mi marca y Una campaña. En lugar de exigir que la persona conozca categorías audiovisuales, traduce su intención en caminos de exploración.'], items: ['Jerarquía de navegación clara.', 'Acciones visibles y accesibles.', 'Categorías expresadas desde la necesidad de la persona.'] },
  { id: 'sinbrief-golf', label: 'Portafolio interactivo: Golf Anywhere', summary: 'Una cámara interactiva documenta el proyecto sin reproducirlo aquí.', title: 'Explorar una selección fotográfica con controles explícitos', paragraphs: ['Golf Anywhere utiliza una experiencia de cámara con zoom, anterior, siguiente, restablecer y acceso a la galería completa. Las instrucciones aparecen en la primera visita y quedan disponibles de forma manual después.', 'El caso documenta la interacción; el sitio publicado conserva la experiencia funcional completa.'], items: ['Ampliación de fotografías.', 'Alternativas a gestos mediante controles.', 'Instrucciones de primera visita y acceso manual posterior.'] },
  { id: 'sinbrief-cotizacion', label: 'Servicios y cotización orientativa', summary: 'El catálogo ayuda a llegar al contacto con una selección informada.', title: 'Una estimación no reemplaza una cotización definitiva', paragraphs: ['El catálogo permite explorar categorías, añadir servicios y adicionales, editarlos o retirarlos desde un panel global. Los rangos de inversión sirven para orientar la decisión y persisten durante la sesión.', 'La cifra comunica una estimación inicial; el alcance final se define junto con el equipo.'] },
  { id: 'sinbrief-nosotros', label: 'Página Nosotros', summary: 'El equipo y la personalidad de marca se presentan mediante interacción.', title: 'La marca también se explica desde quienes la construyen', paragraphs: ['La sección Nosotros presenta al equipo y la personalidad de SinBrief mediante cartas interactivas de los socios documentadas en el caso. La interacción considera click, toque y teclado sin inventar biografías adicionales.'] },
  { id: 'sinbrief-accesibilidad', label: 'Accesibilidad', summary: 'Patrones que mantienen alternativas a gestos y foco identificable.', title: 'El recorrido no depende solo del mouse', paragraphs: ['Se documentan navegación semántica, foco visible, diálogos accesibles, retorno del foco, errores asociados a campos y alternativas a gestos. El proyecto también contempla reduced motion y adaptación responsive.', 'Estas decisiones no equivalen a una certificación WCAG formal.'] },
  { id: 'sinbrief-desarrollo', label: 'Componentes y desarrollo', summary: 'Patrones compartidos reducen duplicación en un producto interactivo.', title: 'Componentes que sostienen la experiencia', paragraphs: ['El proyecto utiliza React, React Router, Vite, CSS Modules, Bootstrap, Framer Motion y Firebase Hosting, según el caso documentado. Componentes como ProjectCover, ProjectFileDialog, ProjectLightbox, QuotePanel, QuoteSummary y useModalDialog permiten mantener patrones compartidos.'], items: ['Frontend publicado en Firebase Hosting.', 'La integración de producción del backend Node/SQLite permanece independiente.', 'No se presenta el backend de solicitudes como desplegado.'] },
  { id: 'sinbrief-resultados', label: 'Resultados y siguientes pasos', summary: 'Un prototipo publicado que prepara mejor la conversación inicial.', title: 'Transparencia en el momento de decidir', paragraphs: ['El resultado documentado es un prototipo funcional, responsive y publicado que permite explorar el trabajo, entender la oferta y llegar al contacto con una selección y un rango de inversión. El aprendizaje central es que la transparencia consiste en mostrar la información adecuada en el momento de tomar una decisión.'], items: ['Validar tareas con usuarios reales.', 'Integrar backend en producción.', 'Completar proyectos y contenido legal.', 'Instrumentar analítica para medir uso y abandono del cotizador.'] },
]

function SinBriefCaseStudy() {
  const { t } = useLanguage()
  const [expandedSection, setExpandedSection] = useState(null)
  const [showDocument, setShowDocument] = useState(false)

  return (
    <main id="main-content" className="sh-case-study sinbrief-case-study">
      <Container fluid="xl" className="sh-case-study__container">
        <ProjectPath current="case-study" projectName="SinBrief" projectHref="/projects/sinbrief" />
        <header className="sh-case-study__header">
          <div className="sh-case-study__header-copy">
            <h1>{t('Caso de estudio UX/UI')}</h1>
            <p className="sh-case-study__intro">{t('Una experiencia digital que convierte la incertidumbre inicial en exploración, entendimiento y una estimación presupuestal.')}</p>
            <div className="sh-case-study__actions">
              <ActionPill href={caseStudyPdf} target="_blank" rel="noopener noreferrer" icon={<span className="action-pill__badge">PDF</span>}>{t('Abrir PDF')}</ActionPill>
              <ActionPill href={caseStudyPdf} download={caseStudyFileName} icon={<span className="action-pill__badge">PDF</span>}>{t('Descargar PDF')}</ActionPill>
            </div>
          </div>
          <CaseStudyImagePreview image={onePage} alt={t('One page de SinBrief con el resumen del caso de estudio, recorrido principal y pantallas del producto.')} label={t('Ampliar one page del caso de estudio de SinBrief')} note={t('Resumen visual de SinBrief. El PDF contiene la documentación completa del caso.')} fit="contain" />
        </header>

        <dl className="sh-case-study__facts">
          <div><dt className="section-label">{t('Rol')}</dt><dd>{t('Investigación UX · estrategia de producto · arquitectura de información · UX/UI · interacción · frontend.')}</dd></div>
          <div><dt className="section-label">{t('Plataforma')}</dt><dd>{t('Sitio web responsive.')}</dd></div>
          <div><dt className="section-label">{t('Tecnología')}</dt><dd>React · JavaScript/JSX · Vite · CSS Modules · Bootstrap · Firebase Hosting.</dd></div>
          <div><dt className="section-label">Website</dt><dd><a href="https://sinbrief.web.app/" target="_blank" rel="noopener noreferrer">sinbrief.web.app</a></dd></div>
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
          <summary>{t('Consultar el documento completo · PDF, 13 páginas')}</summary>
          <p className="sh-case-study__document-note">{t('Para leer con mayor comodidad, ')}<a href={caseStudyPdf} target="_blank" rel="noopener noreferrer">{t('abre el PDF en una pestaña nueva')}</a>.</p>
          {showDocument && <div className="sh-case-study__viewer"><object data={`${caseStudyPdf}#view=FitH&navpanes=0`} type="application/pdf" title={`SinBrief · ${t('Caso de estudio UX/UI')}`}><div className="sh-case-study__fallback"><p>{t('Tu navegador no puede mostrar el PDF directamente.')}</p><a href={caseStudyPdf} target="_blank" rel="noopener noreferrer">{t('Abrir caso de estudio en PDF ')}<span aria-hidden="true">↗</span></a></div></object></div>}
        </details>
      </Container>
    </main>
  )
}

export default SinBriefCaseStudy
