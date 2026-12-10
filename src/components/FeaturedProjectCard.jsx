import InternalLink from './InternalLink.jsx'
import './FeaturedProjectCard.css'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function ProjectIdentity({ project, compact = false }) {
  if (project.isPlaceholder) {
    return <span className="featured-project__placeholder-mark">{project.status}</span>
  }

  return <img className={`featured-project__logo${compact ? ' featured-project__logo--compact' : ''}`} src={project.logo} alt={project.logoAlt ?? project.title} draggable="false" />
}

function FeaturedProjectCard({ project, index, total, isActive, onSelect, onActivate }) {
  const { t } = useLanguage()
  const hasBackgroundImage = Boolean(project.backgroundImage)
  const isMatchaProject = project.id === 'the-matcha'
  const showLogo = !hasBackgroundImage || project.showLogo === true
  const variables = {
    '--project-surface': project.theme?.surface,
    '--project-visual-bg': project.theme?.visualBg,
    '--project-accent': project.theme?.accentColor,
    '--project-overlay': project.theme?.overlay,
    '--project-overlay-mobile': project.theme?.mobileOverlay,
    '--project-background-position': project.theme?.backgroundPosition,
    '--project-background-position-mobile': project.theme?.mobileBackgroundPosition,
    '--project-logo-filter': project.theme?.logoFilter,
    '--project-background-image': hasBackgroundImage ? `url(${project.backgroundImage})` : undefined,
  }

  if (!isActive) {
    return (
      <button
        type="button"
      className={`featured-project featured-project--preview${project.isPlaceholder ? ' featured-project--placeholder' : ''}${hasBackgroundImage ? ' featured-project--has-background' : ''}${isMatchaProject ? ' featured-project--matcha' : ''}`}
        style={variables}
        aria-label={`${t('Mostrar ')}${project.title}`}
        onClick={() => onSelect(index)}
      >
        {showLogo && <ProjectIdentity project={project} compact />}
        <span className="featured-project__preview-title">{project.title}</span>
        {project.isPlaceholder ? <span className="featured-project__preview-status">{project.status}</span> : <span className="featured-project__preview-tags">{project.tags.slice(0, 2).join(' · ')}</span>}
        <span className="featured-project__preview-action" aria-hidden="true">{t('Ver en foco →')}</span>
      </button>
    )
  }

  return (
    <article
      className={`featured-project featured-project--active${project.isPlaceholder ? ' featured-project--placeholder' : ''}${hasBackgroundImage ? ' featured-project--has-background' : ''}${isMatchaProject ? ' featured-project--matcha' : ''}`}
      style={variables}
      role={project.href ? 'link' : 'group'}
      aria-roledescription={project.href ? undefined : 'diapositiva'}
      aria-label={`${index + 1} ${t('de')} ${total}: ${project.title}`}
      tabIndex={project.href ? 0 : undefined}
      data-carousel-active="true"
      onClick={event => {
        if (!project.href || event.target.closest('a, button, input, textarea, select')) return
        onActivate?.()
      }}
      onKeyDown={event => {
        if (event.key !== 'Enter' || !project.href) return
        event.preventDefault()
        onActivate?.()
      }}
    >
      {showLogo && <header className="featured-project__header"><ProjectIdentity project={project} /></header>}
      <div className="featured-project__content">
        <h3 className="featured-project__title">{project.title}</h3>
        {project.isPlaceholder ? (
          <p className="featured-project__description">{t('Espacio reservado para un próximo caso de estudio.')}</p>
        ) : (
          <>
            <p className="featured-project__description">{t(project.description)}</p>
            <ul className="featured-project__tags" aria-label={t('Áreas del proyecto')}>
              {project.tags.map(tag => <li key={tag}>{tag}</li>)}
            </ul>
            <InternalLink className="featured-project__cta" to={project.href}>
              {t('Ver proyecto')} <span aria-hidden="true">→</span>
            </InternalLink>
          </>
        )}
      </div>
      {project.image && !hasBackgroundImage && (
        <InternalLink className="featured-project__visual" to={project.href} aria-label="Abrir proyecto SH — Servicios para Hogares">
          <img src={project.image} alt={project.imageAlt} draggable="false" />
        </InternalLink>
      )}
    </article>
  )
}

export default FeaturedProjectCard
