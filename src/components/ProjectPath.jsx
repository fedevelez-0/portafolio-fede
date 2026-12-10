import InternalLink from './InternalLink.jsx'
import './ProjectPath.css'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function ProjectPath({ current, projectName = 'SH · Servicios para Hogares', projectHref = '/projects/sh' }) {
  const { language, t } = useLanguage()
  const isProject = current === 'project'

  return (
    <nav className="project-path" aria-label={t('Ruta de navegación')}>
      <ol>
        <li><InternalLink to="/#projects">{t('Proyectos')}</InternalLink></li>
        <li>
          {isProject
            ? <span aria-current="page">{projectName === 'SH · Servicios para Hogares' && language === 'en' ? 'SH · Home Services' : projectName}</span>
            : <InternalLink to={projectHref}>{projectName === 'SH · Servicios para Hogares' && language === 'en' ? 'SH · Home Services' : projectName}</InternalLink>}
        </li>
        {!isProject && <li><span aria-current="page">{t('Caso de estudio')}</span></li>}
      </ol>
    </nav>
  )
}

export default ProjectPath
