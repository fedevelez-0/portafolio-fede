import { useEffect, useRef, useState } from 'react'
import './CaseStudyImagePreview.css'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function CaseStudyImagePreview({ image, alt, label, note, fit = 'cover' }) {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [zoom, setZoom] = useState(1)
  const triggerRef = useRef(null)
  const lightboxRef = useRef(null)
  const closeButtonRef = useRef(null)

  const close = () => {
    setIsOpen(false)
    setZoom(1)
  }

  const open = () => {
    setZoom(1)
    setIsOpen(true)
  }

  const changeZoom = amount => setZoom(current => Math.min(3, Math.max(0.5, Number((current + amount).toFixed(2)))))

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    const trigger = triggerRef.current
    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`
    closeButtonRef.current?.focus()

    const handleKeyDown = event => {
      if (event.key === 'Escape') return close()
      if (event.key === '+' || event.key === '=') {
        event.preventDefault()
        return changeZoom(0.25)
      }
      if (event.key === '-') {
        event.preventDefault()
        return changeZoom(-0.25)
      }
      if (event.key !== 'Tab') return

      const focusable = [...(lightboxRef.current?.querySelectorAll('button:not(:disabled)') ?? [])]
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
      document.removeEventListener('keydown', handleKeyDown)
      trigger?.focus()
    }
  }, [isOpen])

  return (
    <figure className={`case-study-image-preview case-study-image-preview--${fit}`}>
      <button ref={triggerRef} type="button" className="case-study-image-preview__trigger" onClick={open} aria-label={label}>
        <img src={image} alt={alt} decoding="async" />
      </button>
      {note && <figcaption className="visually-hidden">{note}</figcaption>}
      {isOpen && <div className="case-study-image-preview__lightbox" role="dialog" aria-modal="true" aria-label={label} onMouseDown={close}>
        <div className="case-study-image-preview__lightbox-content" ref={lightboxRef} onMouseDown={event => event.stopPropagation()}>
          <div className="case-study-image-preview__lightbox-actions">
            <div className="case-study-image-preview__zoom-controls" aria-label={t('Controles de zoom')}>
              <button type="button" onClick={() => changeZoom(-0.25)} disabled={zoom <= 0.5} aria-label={t('Reducir zoom')}>−</button>
              <output aria-live="polite">{Math.round(zoom * 100)}%</output>
              <button type="button" onClick={() => changeZoom(0.25)} disabled={zoom >= 3} aria-label={t('Aumentar zoom')}>+</button>
            </div>
            <button ref={closeButtonRef} type="button" onClick={close} aria-label={t('Cerrar imagen ampliada')}>{t('Cerrar')}</button>
          </div>
          <div className="case-study-image-preview__lightbox-viewport">
            <img src={image} alt={alt} style={{ transform: `scale(${zoom})` }} />
          </div>
        </div>
      </div>}
    </figure>
  )
}

export default CaseStudyImagePreview
