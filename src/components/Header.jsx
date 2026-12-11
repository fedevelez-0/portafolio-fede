import { Container, Nav, Navbar } from 'react-bootstrap'
import { useEffect, useState } from 'react'
import InternalLink from './InternalLink.jsx'
import CvDownloadMenu from './CvDownloadMenu.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './Header.css'

function Header({ pathname = '/' }) {
  const { language, setLanguage, t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const updateHeader = () => {
      setIsScrolled(window.scrollY > 20)
      if (pathname.startsWith('/projects/')) {
        setActiveSection('work')
        return
      }
      if (pathname === '/como-trabajo' || pathname === '/how-i-work') {
        setActiveSection('how')
        return
      }
      const current = ['work', 'about', 'contact'].find(id => {
        const bounds = document.getElementById(id)?.getBoundingClientRect()
        return bounds && bounds.top <= 140 && bounds.bottom > 140
      })
      setActiveSection(current || '')
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })

    return () => window.removeEventListener('scroll', updateHeader)
  }, [pathname])

  return (
    <Navbar
      expand="md"
      variant="light"
      expanded={isExpanded}
      onToggle={setIsExpanded}
      className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}
    >
      <Container fluid="xl" className="site-header__container">
        <Navbar.Brand as={InternalLink} to="/" className="site-header__brand" onClick={() => setIsExpanded(false)}>
          <span className="site-header__name">Federico Vélez</span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="main-navigation"
          label={isExpanded ? t('Cerrar menú de navegación') : t('Abrir menú de navegación')}
          aria-expanded={isExpanded}
          className="site-header__toggle"
        />

        <Navbar.Collapse id="main-navigation" className="site-header__collapse">
          <Nav className="site-header__nav ms-md-auto" activeKey={activeSection} aria-label={t('Navegación principal')} onSelect={() => setIsExpanded(false)}>
            <Nav.Link as={InternalLink} eventKey="work" to="/#projects" aria-current={activeSection === 'work' ? 'location' : undefined}>{t('Proyectos')}</Nav.Link>
            <Nav.Link as={InternalLink} eventKey="about" to="/#about" aria-current={activeSection === 'about' ? 'location' : undefined}>{t('Sobre mí')}</Nav.Link>
            <Nav.Link as={InternalLink} eventKey="how" to={language === 'en' ? '/how-i-work' : '/como-trabajo'} aria-current={activeSection === 'how' ? 'page' : undefined}>{language === 'en' ? 'How I work' : 'Cómo trabajo'}</Nav.Link>
            <Nav.Link as={InternalLink} eventKey="contact" to="/#contact" aria-current={activeSection === 'contact' ? 'location' : undefined}>{t('Contacto')}</Nav.Link>
            <div className="language-switcher" role="group" aria-label={t('Seleccionar idioma')}>
              <button type="button" className={language === 'es' ? 'is-active' : ''} aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>ES</button>
              <button type="button" className={language === 'en' ? 'is-active' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
            </div>
            <CvDownloadMenu onSelect={() => setIsExpanded(false)} />
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
