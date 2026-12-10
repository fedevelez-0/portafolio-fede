import { useEffect, useId, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './CvDownloadMenu.css'

function CvDownloadMenu({ variant = 'header', onSelect }) {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)
  const buttonRef = useRef(null)
  const menuId = useId()

  useEffect(() => {
    if (!isOpen) return undefined
    const closeFromOutside = event => {
      if (!menuRef.current?.contains(event.target)) setIsOpen(false)
    }
    const closeFromEscape = event => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', closeFromOutside)
    document.addEventListener('keydown', closeFromEscape)
    return () => {
      document.removeEventListener('pointerdown', closeFromOutside)
      document.removeEventListener('keydown', closeFromEscape)
    }
  }, [isOpen])

  const closeMenu = () => {
    setIsOpen(false)
    onSelect?.()
  }

  return (
    <div className={`cv-download-menu cv-download-menu--${variant}`} ref={menuRef}>
      <button
        ref={buttonRef}
        type="button"
        className="cv-download-menu__trigger"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-haspopup="menu"
        onClick={() => setIsOpen(open => !open)}
      >
        <span>{t('Descargar CV')}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      {isOpen && <div id={menuId} className="cv-download-menu__list" role="menu" aria-label={t('Descargar CV')}>
        <a role="menuitem" href="/cv/federico-velez-cv-es.pdf" download="federico-velez-cv-es.pdf" onClick={closeMenu}>{t('Español')} <span aria-hidden="true">PDF</span></a>
        <a role="menuitem" href="/cv/federico-velez-cv-en.pdf" download="federico-velez-cv-en.pdf" onClick={closeMenu}>{t('Inglés')} <span aria-hidden="true">PDF</span></a>
      </div>}
    </div>
  )
}

export default CvDownloadMenu
