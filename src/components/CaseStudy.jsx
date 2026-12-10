import { useEffect, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import ProjectPath from './ProjectPath.jsx'
import ActionPill from './ActionPill.jsx'
import caseStudyPdf from '../assets/SH_Servicios_para_Hogares_Caso_de_Estudio_UX_UI_FINAL.pdf'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './CaseStudy.css'

const caseStudyFileName = 'SH_Servicios_para_Hogares_Caso_de_Estudio_UX_UI_FINAL.pdf'

// Summary of the existing project PDF. Proposed validation is not a measured result.
const sections = [
  {
    id: 'sh-reto', label: 'Comprender el problema', title: 'La fricción empieza antes de buscar',
    summary: 'Fricciones antes de buscar, comparar y confiar en un servicio.',
    visual: '/images/chapter-problem.png',
    paragraphs: [
      'Contratar ayuda para el hogar suele combinar recomendaciones personales, búsquedas y conversaciones por WhatsApp. Comparar confianza, disponibilidad, precio y respaldo puede resultar difícil.',
      'El proceso documentado reúne desk research, benchmark, entrevistas y síntesis de oportunidades. El reto es orientar a quien sabe qué quiere resolver, pero no necesariamente qué profesional necesita ni cómo explicar su solicitud.',
      'También se contempla al proveedor: entender el alcance antes de desplazarse ayuda a reducir información incompleta y coordinación innecesaria.',
    ],
  },
  {
    id: 'sh-decisiones', label: 'Decisiones de producto', title: 'Orientación con control para el usuario',
    summary: 'Cómo el asistente orienta sin quitarle control a la persona.',
    visual: '/images/chapter-decisions.png',
    paragraphs: ['El asistente permite describir una necesidad con palabras cotidianas y hace preguntas de seguimiento cuando ayudan a aclarar la solicitud.'],
    items: [
      'La guía con IA es opcional. La búsqueda directa y las categorías siguen disponibles.',
      'El usuario puede confirmar o corregir la recomendación. La IA orienta sobre el servicio; no ofrece un diagnóstico técnico infalible.',
      'La foto es opcional y aporta contexto cuando resulta útil.',
      'El profesional recibe una solicitud estructurada. El cliente puede revisar especialidad, disponibilidad, precio orientativo y señales de confianza.',
    ],
  },
  {
    id: 'sh-flujo', label: 'Arquitectura e interfaz', title: 'De la necesidad a una solicitud confirmada',
    summary: 'El recorrido desde explicar una necesidad hasta confirmar la solicitud.',
    visual: '/images/chapter-architecture.png',
    paragraphs: ['La arquitectura conecta el lado cliente y el lado profesional. El profesional dispone de registro, especialidades, tarifas, disponibilidad, solicitudes y agenda.'],
    ordered: true,
    items: ['Expresar la necesidad mediante búsqueda, categorías o asistente.', 'Aclarar el contexto y confirmar o corregir el servicio recomendado.', 'Comparar profesionales y revisar su perfil y disponibilidad.', 'Confirmar la solicitud con un resumen del servicio y la estimación.'],
  },
  {
    id: 'sh-sistema', label: 'Identidad y design system', title: 'Confianza, claridad y cercanía',
    summary: 'Principios visuales, componentes y reglas que sostienen la experiencia.',
    visual: '/images/chapter-system.png',
    paragraphs: [
      'El monograma SH entrelazado representa la conexión entre cliente y profesional. La dirección visual combina verdes, una base cálida y acentos terracota.',
      'El sistema definido contempla Plus Jakarta Sans para títulos, Source Sans 3 para interfaz y texto, espaciado en base de 4 px y grids de 12, 8 y 4 columnas para escritorio, tablet y móvil.',
      'Los componentes prioritarios incluyen formularios, tarjetas de profesionales, disponibilidad, precios orientativos y estados del servicio. El objetivo de accesibilidad contempla contraste, foco visible y señales que no dependan únicamente del color.',
    ],
  },
  {
    id: 'sh-validacion', label: 'Próxima validación', title: 'Qué falta comprobar con usuarios',
    summary: 'Las preguntas que deben comprobarse antes de llevar la idea adelante.',
    visual: '/images/chapter-validation.png',
    paragraphs: ['El caso documenta una propuesta conceptual y un plan de pruebas. No se presentan métricas de impacto ni resultados de usabilidad como si ya hubieran sido medidos.'],
    items: ['Si las personas saben cómo empezar a describir su necesidad.', 'Si las preguntas de seguimiento son relevantes y comprensibles.', 'Si entienden que pueden corregir la recomendación de IA.', 'Si el resumen de la solicitud y el rango de precio resultan claros.'],
  },
]

function CaseStudy() {
  const { t } = useLanguage()
  const [showDocument, setShowDocument] = useState(false)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [previewZoom, setPreviewZoom] = useState(1)
  const [expandedSection, setExpandedSection] = useState(null)
  const previewTriggerRef = useRef(null)
  const lightboxRef = useRef(null)
  const closeButtonRef = useRef(null)

  const closePreview = () => {
    setIsPreviewOpen(false)
    setPreviewZoom(1)
  }

  const openPreview = (event) => {
    previewTriggerRef.current = event.currentTarget
    setIsPreviewOpen(true)
  }

  const changePreviewZoom = (amount) => {
    setPreviewZoom((currentZoom) => Math.min(3, Math.max(0.5, Number((currentZoom + amount).toFixed(2)))))
  }
  const previewZoomPercent = Math.round(previewZoom * 100)

  const toggleSection = (sectionId) => {
    setExpandedSection((currentSection) => currentSection === sectionId ? null : sectionId)
  }

  useEffect(() => {
    if (!isPreviewOpen) return undefined
    const previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closePreview()
      if (event.key !== 'Tab') return

      const focusableElements = [...(lightboxRef.current?.querySelectorAll('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])') ?? [])]
      if (!focusableElements.length) return
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previewTriggerRef.current?.focus()
    }
  }, [isPreviewOpen])

  return (
    <main id="main-content" className="sh-case-study">
      <Container fluid="xl" className="sh-case-study__container">
        <ProjectPath current="case-study" />
        <header className="sh-case-study__header">
          <div className="sh-case-study__header-copy">
            <h1>{t('Caso de estudio UX/UI')}</h1>
            <p className="sh-case-study__intro">{t('Ayudar a las personas a convertir una necesidad del hogar en una solicitud clara y encontrar profesionales compatibles.')}</p>
            <div className="sh-case-study__actions">
              <ActionPill href={caseStudyPdf} target="_blank" rel="noopener noreferrer" icon={<span className="action-pill__badge">PDF</span>}>{t('Abrir PDF')}</ActionPill>
              <ActionPill href={caseStudyPdf} download={caseStudyFileName} icon={<span className="action-pill__badge">PDF</span>}>{t('Descargar PDF')}</ActionPill>
            </div>
          </div>
          <button className="sh-case-study__preview" type="button" onClick={openPreview} aria-label={t('Ampliar la lámina del caso de estudio')}>
            <img src="/images/sh-one-page.png" alt={t('Lámina del caso de estudio de SH con el proceso UX/UI, pantallas y sistema visual.')} width="1491" height="1055" decoding="async" />
            <span className="sh-case-study__preview-hint" aria-hidden="true">{t('Ver en grande ↗')}</span>
          </button>
        </header>

        <dl className="sh-case-study__facts">
          <div><dt className="section-label">{t('Rol')}</dt><dd>UX/UI &amp; Product Designer</dd></div>
          <div><dt className="section-label">{t('Plataforma')}</dt><dd>{t('Web responsive')}</dd></div>
          <div><dt className="section-label">{t('Alcance')}</dt><dd>{t('MVP conceptual')}</dd></div>
          <div><dt className="section-label">{t('Contexto')}</dt><dd>{t('Servicios del hogar · Medellín')}</dd></div>
        </dl>
        {sections.map(section => {
          const List = section.ordered ? 'ol' : 'ul'
          const isExpanded = expandedSection === section.id
          return (
            <section key={section.id} id={section.id} className={`sh-case-study__section section-anchor${isExpanded ? ' is-expanded' : ''}`} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>
                <button type="button" aria-controls={`${section.id}-content`} aria-expanded={isExpanded} onClick={() => toggleSection(section.id)}>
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
          <summary>{t('Consultar el documento completo · PDF, 14 páginas')}</summary>
          <p className="sh-case-study__document-note">{t('Para leer con mayor comodidad en móvil, ')}<a href={caseStudyPdf} target="_blank" rel="noopener noreferrer">{t('abre el PDF en una pestaña nueva')}</a>.</p>
          {showDocument && <div className="sh-case-study__viewer">
          <object data={`${caseStudyPdf}#view=FitH&navpanes=0`} type="application/pdf" title="SH — Servicios para Hogares · Caso de estudio UX/UI">
            <div className="sh-case-study__fallback">
              <p>{t('Tu navegador no puede mostrar el PDF directamente.')}</p>
              <a href={caseStudyPdf} target="_blank" rel="noopener noreferrer">{t('Abrir caso de estudio en PDF ')}<span className="document-icon" aria-hidden="true">PDF</span><span aria-hidden="true">↗</span></a>
            </div>
          </object>
          </div>}
        </details>
        {isPreviewOpen && <div className="sh-case-study__lightbox" role="dialog" aria-modal="true" aria-label={t('Lámina ampliada del caso de estudio')} onMouseDown={closePreview}>
          <div className="sh-case-study__lightbox-content" ref={lightboxRef} onMouseDown={event => event.stopPropagation()}>
            <div className="sh-case-study__lightbox-actions">
              <button type="button" onClick={() => changePreviewZoom(-0.25)} disabled={previewZoom <= 0.5} aria-label={t('Alejar imagen')}>−</button>
              <button type="button" onClick={() => setPreviewZoom(1)} disabled={previewZoom === 1} aria-label={t('Restablecer imagen a 100%')}>{previewZoomPercent}%</button>
              <button type="button" onClick={() => changePreviewZoom(0.25)} disabled={previewZoom >= 3} aria-label={t('Acercar imagen')}>+</button>
              <a href="/images/sh-one-page.png" download="SH-servicios-para-hogares-one-page.png">{t('Descargar')} <span aria-hidden="true">↓</span></a>
              <button className="sh-case-study__lightbox-close" type="button" ref={closeButtonRef} onClick={closePreview}>{t('Cerrar')} <span aria-hidden="true">×</span></button>
            </div>
            <img src="/images/sh-one-page.png" alt={t('Lámina del caso de estudio de SH con el proceso UX/UI, pantallas y sistema visual.')} width="1491" height="1055" style={{ width: `${previewZoom * 100}%` }} />
          </div>
        </div>}
      </Container>
    </main>
  )
}

export default CaseStudy
