import { useEffect, useId, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import ActionPill from './ActionPill.jsx'
import CvDownloadMenu from './CvDownloadMenu.jsx'
import InternalLink from './InternalLink.jsx'
import howIWorkContent from '../content/howIWork.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './ProjectPath.css'
import './HowIWork.css'

// Íconos de línea simples (24 × 24) para las tarjetas de "Qué construyo".
const icons = {
  browser: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></>,
  app: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16M13 9h5M13 13h5M13 17h3" /></>,
  workspace: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><path d="M14 17.5h7M17.5 14v7" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M8 14h3v3H8z" /></>,
  bag: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  gauge: <><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 18 4-5" /><path d="M8 18h.01M16 18h.01" /></>,
}

function Icon({ name }) {
  return <svg className="hiw-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icons[name]}</svg>
}

function SectionHeader({ id, label, title, intro }) {
  return (
    <header className="hiw-section__header" data-reveal>
      <p className="section-label section-label--section">{label}</p>
      <h2 id={id} className="hiw-section__title">{title}</h2>
      {intro && <p className="hiw-section__intro">{intro}</p>}
    </header>
  )
}

const getTone = score => score >= 90 ? 'good' : score >= 50 ? 'average' : 'poor'

function ScoreRing({ score, size = 'md' }) {
  const radius = 42
  const circumference = 2 * Math.PI * radius
  return (
    <svg className={`hiw-ring hiw-ring--${size} hiw-ring--${getTone(score)}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle className="hiw-ring__track" cx="50" cy="50" r={radius} />
      <circle className="hiw-ring__value" cx="50" cy="50" r={radius} strokeDasharray={circumference} strokeDashoffset={circumference * (1 - score / 100)} />
      <text x="50" y="50" className="hiw-ring__label" dominantBaseline="central" textAnchor="middle">{score}</text>
    </svg>
  )
}

function QualityPanel({ panel }) {
  const [activeId, setActiveId] = useState(panel.categories[0].id)
  const tabRefs = useRef([])
  const baseId = useId()
  const activeIndex = panel.categories.findIndex(category => category.id === activeId)
  const active = panel.categories[activeIndex]
  const legend = Object.fromEntries(panel.legend.map(item => [item.tone, item.label]))

  // Navegación con flechas entre pestañas (patrón WAI-ARIA Tabs).
  const onKeyDown = event => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    let next
    if (event.key in keys) next = (activeIndex + keys[event.key] + panel.categories.length) % panel.categories.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = panel.categories.length - 1
    else return
    event.preventDefault()
    setActiveId(panel.categories[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="hiw-panel">
      <div className="hiw-panel__bar">
        <span className="hiw-panel__dots" aria-hidden="true"><span /><span /><span /></span>
        <span className="hiw-panel__badge">{panel.demo}</span>
      </div>
      <div className="hiw-panel__body">
        <div className="hiw-panel__tabs" role="tablist" aria-label={panel.tablist} aria-orientation="vertical" onKeyDown={onKeyDown}>
          {panel.categories.map((category, index) => {
            const isActive = category.id === activeId
            return (
              <button
                key={category.id}
                ref={node => { tabRefs.current[index] = node }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`${baseId}-panel`}
                tabIndex={isActive ? 0 : -1}
                className={`hiw-panel__tab${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveId(category.id)}
              >
                <ScoreRing score={category.score} size="sm" />
                <span className="hiw-panel__tab-label">{category.label}</span>
                <span className="visually-hidden">{`: ${category.score} ${panel.scoreOf}`}</span>
              </button>
            )
          })}
        </div>
        <div className="hiw-panel__detail" role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${active.id}`} tabIndex={0}>
          <div className="hiw-panel__score">
            <ScoreRing score={active.score} size="lg" />
            <div>
              <p className="hiw-panel__score-title">{active.label}</p>
              <p className={`hiw-panel__status hiw-panel__status--${getTone(active.score)}`}>{active.score} {panel.scoreOf} · {legend[getTone(active.score)]}</p>
              <p className="hiw-panel__summary">{active.summary}</p>
            </div>
          </div>
          <h3 className="hiw-panel__recommendations-title">{panel.recommendationsTitle}</h3>
          <ul className="hiw-panel__recommendations">
            {active.items.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}

// Pastillas del stack: al tocarlas muestran una explicación breve (toggletip accesible).
function StackLayers({ stack }) {
  const [openTool, setOpenTool] = useState(null)
  const [alignEnd, setAlignEnd] = useState(false)
  const rootRef = useRef(null)
  const baseId = useId()

  useEffect(() => {
    if (!openTool) return undefined
    const closeOutside = event => { if (!rootRef.current?.contains(event.target)) setOpenTool(null) }
    const closeOnEscape = event => { if (event.key === 'Escape') setOpenTool(null) }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [openTool])

  const toggle = (event, tool) => {
    // Si la burbuja no cabe a la derecha, se alinea al final de la pastilla.
    setAlignEnd(event.currentTarget.getBoundingClientRect().left + 290 > window.innerWidth - 16)
    setOpenTool(current => current === tool ? null : tool)
  }

  return (
    <dl className="hiw-stack" ref={rootRef}>
      {stack.layers.map(layer => (
        <div key={layer.title} className="hiw-stack__row">
          <dt>{layer.title}</dt>
          <dd>
            <ul>
              {layer.items.map(item => {
                const isOpen = openTool === item
                const tipId = `${baseId}-${item.replace(/[^a-z0-9]/gi, '')}`
                return (
                  <li key={item} className="hiw-tool">
                    <button type="button" className={`hiw-tool__chip${isOpen ? ' is-open' : ''}`} aria-expanded={isOpen} aria-controls={tipId} onClick={event => toggle(event, item)}>{item}</button>
                    <span id={tipId} role="status" className={`hiw-tool__tip${isOpen ? ' is-open' : ''}${alignEnd ? ' is-end' : ''}`}>{isOpen ? stack.tools[item] : ''}</span>
                  </li>
                )
              })}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  )
}

function HowIWork() {
  const { language } = useLanguage()
  const content = howIWorkContent[language] ?? howIWorkContent.es
  const { hero, build, process, audit, panel, stack, ai, cta, breadcrumb } = content

  return (
    <main id="main-content" className="hiw">
      <Container fluid="xl" className="hiw__container">
        <nav className="project-path" aria-label={language === 'en' ? 'Breadcrumb' : 'Ruta de navegación'}>
          <ol>
            <li><InternalLink to="/">{breadcrumb.home}</InternalLink></li>
            <li><span aria-current="page">{breadcrumb.current}</span></li>
          </ol>
        </nav>

        <header className="hiw-hero" data-reveal>
          <p className="section-label section-label--section">{hero.label}</p>
          <h1 className="hiw-hero__title">{hero.title}</h1>
          <p className="hiw-hero__intro">{hero.intro}</p>
          <nav className="hiw-hero__jump" aria-label={hero.jump}>
            <ul>
              {hero.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.label}</a></li>)}
            </ul>
          </nav>
        </header>

        <section className="hiw-section section-anchor" id="que-construyo" aria-labelledby="hiw-build-title">
          <SectionHeader id="hiw-build-title" label={build.label} title={build.title} />
          <ul className="hiw-build">
            {howIWorkContent.shared.build.map(({ id, icon }, index) => {
              const item = build.items[id]
              return (
                <li key={id} className="hiw-build__card" data-reveal style={{ '--reveal-delay': `${index * 60}ms` }}>
                  <div className="hiw-build__head"><Icon name={icon} /><h3>{item.title}</h3></div>
                  <p>{item.text}</p>
                  <span className="hiw-build__example">{item.example}</span>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="hiw-section section-anchor" id="proceso" aria-labelledby="hiw-process-title">
          <SectionHeader id="hiw-process-title" label={process.label} title={process.title} intro={process.intro} />
          <ol className="hiw-flow" data-reveal>
            <li className="hiw-flow__item hiw-flow__item--start">
              <span className="hiw-flow__step" aria-hidden="true">1</span>
              <h3>{process.start.title}</h3>
              <p>{process.start.text}</p>
            </li>
            <li className="hiw-flow__item hiw-flow__item--routes">
              <span className="hiw-flow__step" aria-hidden="true">2</span>
              <div className="hiw-flow__routes">
                {process.routes.map(route => (
                  <article key={route.id} className={`hiw-route hiw-route--${route.id}`}>
                    <p className="hiw-route__tag">{route.tag}</p>
                    <h3>{route.title}</h3>
                    <p className="hiw-route__when">{route.when}</p>
                    <ol>{route.steps.map(step => <li key={step}>{step}</li>)}</ol>
                  </article>
                ))}
              </div>
            </li>
            <li className="hiw-flow__item hiw-flow__item--end">
              {process.end.map((item, index) => (
                <div key={item.title} className="hiw-flow__end">
                  <span className="hiw-flow__step" aria-hidden="true">{index + 3}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </li>
          </ol>
        </section>

        <section className="hiw-section section-anchor" id="auditorias" aria-labelledby="hiw-audit-title">
          <SectionHeader id="hiw-audit-title" label={audit.label} title={audit.title} />
          <ol className="hiw-layers">
            {audit.layers.map((layer, index) => (
              <li key={layer.step} className="hiw-layers__item" data-reveal style={{ '--reveal-delay': `${index * 60}ms` }}>
                <span className="hiw-layers__step" aria-hidden="true">{layer.step}</span>
                <h3>{layer.title}</h3>
                <p>{layer.text}</p>
                {layer.checklist && <ul className="hiw-checklist">{layer.checklist.map(check => <li key={check}>{check}</li>)}</ul>}
              </li>
            ))}
          </ol>
          <h3 className="hiw-types__title">{audit.typesTitle}</h3>
          <ul className="hiw-types" data-reveal>
            {audit.types.map(type => <li key={type.title}><strong>{type.title}</strong><span>{type.text}</span></li>)}
          </ul>
        </section>

        <section className="hiw-section section-anchor" id="panel" aria-labelledby="hiw-panel-title">
          <div className="hiw-split hiw-split--panel">
            <div>
              <SectionHeader id="hiw-panel-title" label={panel.label} title={panel.title} intro={panel.intro} />
              <div className="hiw-panel__legend">
                <span className="hiw-panel__legend-title">{panel.legendTitle}</span>
                {panel.legend.map(item => (
                  <span key={item.tone} className={`hiw-panel__legend-item hiw-panel__legend-item--${item.tone}`}><span aria-hidden="true" />{item.range} · {item.label}</span>
                ))}
              </div>
            </div>
            <div data-reveal style={{ '--reveal-delay': '100ms' }}><QualityPanel key={language} panel={panel} /></div>
          </div>
        </section>

        <section className="hiw-section section-anchor" id="stack" aria-labelledby="hiw-stack-title">
          <SectionHeader id="hiw-stack-title" label={stack.label} title={stack.title} />
          <div className="hiw-split">
            <div>
              <h3 className="hiw-subtitle">{stack.choiceTitle}</h3>
              <ul className="hiw-choices">
                {stack.choices.map((choice, index) => <li key={choice.tech} data-reveal style={{ '--reveal-delay': `${index * 60}ms` }}><strong>{choice.tech}</strong><p>{choice.when}</p></li>)}
              </ul>
            </div>
            <div>
              <h3 className="hiw-subtitle">{stack.layersTitle} <span className="hiw-subtitle__hint">{stack.hint}</span></h3>
              <div data-reveal style={{ '--reveal-delay': '120ms' }}><StackLayers key={language} stack={stack} /></div>
            </div>
          </div>
        </section>

        <section className="hiw-section section-anchor" id="ia" aria-labelledby="hiw-ai-title">
          <SectionHeader id="hiw-ai-title" label={ai.label} title={ai.title} />
          <ul className="hiw-principles" data-reveal>
            {ai.principles.map((principle, index) => (
              <li key={principle.title}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div><h3>{principle.title}</h3><p>{principle.text}</p></div></li>
            ))}
          </ul>
          <div className="hiw-ai__grid" data-reveal style={{ '--reveal-delay': '80ms' }}>
            <div>
              <h3 className="hiw-subtitle">{ai.skillsTitle}</h3>
              <ul className="hiw-skills">
                {ai.skills.map(skill => <li key={skill.name}><strong>{skill.name}</strong><span>{skill.text}</span></li>)}
              </ul>
            </div>
            <div>
              <h3 className="hiw-subtitle">{ai.promptTitle}</h3>
              <dl className="hiw-prompt">
                {ai.promptParts.map(part => <div key={part.key}><dt>{part.key}</dt><dd>{part.value}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className="hiw-cta" aria-labelledby="hiw-cta-title">
          <h2 id="hiw-cta-title">{cta.title}</h2>
          <div className="hiw-cta__actions">
            <ActionPill to="/#projects">{cta.projects}</ActionPill>
            <ActionPill to="/#contact">{cta.contact}</ActionPill>
            <CvDownloadMenu variant="about" />
          </div>
        </section>
      </Container>
    </main>
  )
}

export default HowIWork
