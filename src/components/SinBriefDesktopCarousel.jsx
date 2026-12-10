import { useState } from 'react'
import './SinBriefDesktopCarousel.css'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function SinBriefDesktopCarousel({ screens = [], projectName = 'SinBrief', showAddress = true }) {
  const { t } = useLanguage()
  const [activeScreen, setActiveScreen] = useState(0)
  const hasScreens = screens.length > 0
  const currentScreen = screens[activeScreen]
  const showNextScreen = () => setActiveScreen(current => (current + 1) % screens.length)
  const showPreviousScreen = () => setActiveScreen(current => (current - 1 + screens.length) % screens.length)

  const handleScreenKeyDown = event => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      showNextScreen()
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      showPreviousScreen()
    }
  }

  return (
    <figure className="sinbrief-desktop" aria-labelledby="sinbrief-desktop-caption">
      <div className="sinbrief-desktop__device">
        <div className="sinbrief-desktop__chrome" aria-hidden="true"><span /><span /><span />{showAddress && <small>sinbrief.web.app</small>}</div>
        {hasScreens ? <button type="button" className="sinbrief-desktop__screen" onClick={showNextScreen} onKeyDown={handleScreenKeyDown} aria-label={`${t('Pantalla')} ${activeScreen + 1} ${t('de')} ${screens.length}: ${currentScreen.label}. ${t('Haz clic para ver la siguiente pantalla; usa las flechas izquierda y derecha para navegar.')}`}>
          <img src={currentScreen.src} alt={currentScreen.alt} />
        </button> : <div className="sinbrief-desktop__empty">
          <p>{t('Galería de pantallas')}</p>
          <span>{t('Las capturas reales del recorrido se integrarán aquí.')}</span>
        </div>}
      </div>
      {hasScreens ? <div className="sinbrief-desktop__navigation" aria-label={`${t('Navegación de pantallas de ')}${projectName}`}>
        <button type="button" className="sinbrief-desktop__arrow" onClick={showPreviousScreen} aria-label={t('Ver pantalla anterior')}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m11.5 4-6 6 6 6M6 10h9" /></svg>
        </button>
        <p id="sinbrief-desktop-caption" className="sinbrief-desktop__caption">{currentScreen.label}</p>
        <button type="button" className="sinbrief-desktop__arrow" onClick={showNextScreen} aria-label={t('Ver siguiente pantalla')}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8.5 4 6 6-6 6m5.5-6H5" /></svg>
        </button>
      </div> : <figcaption id="sinbrief-desktop-caption">{t('Mockup de escritorio preparado para el recorrido visual de ')}{projectName}.</figcaption>}
    </figure>
  )
}

export default SinBriefDesktopCarousel
