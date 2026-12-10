import { useState } from 'react'
import matchaScreenAbout from '../assets/images/the-matcha-phone-about.png'
import matchaScreenBlog from '../assets/images/the-matcha-phone-blog.png'
import matchaScreenContact from '../assets/images/the-matcha-phone-contact.png'
import matchaScreenHome from '../assets/images/the-matcha-phone-home.png'
import matchaScreenProduct from '../assets/images/the-matcha-phone-product.png'
import './MatchaPhoneCarousel.css'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const matchaScreens = [
  { id: 'home', label: 'Inicio', image: matchaScreenHome, alt: 'Página de inicio de THE MATCHA con el producto premium y el llamado a comprar.', position: 'center' },
  { id: 'product', label: 'Producto', image: matchaScreenProduct, alt: 'Página de producto de Té Matcha Premium de THE MATCHA.', position: 'center' },
  { id: 'about', label: 'Sobre nosotros', image: matchaScreenAbout, alt: 'Página Sobre nosotros de THE MATCHA con información sobre tradición y bienestar.', position: 'center' },
  { id: 'contact', label: 'Contacto', image: matchaScreenContact, alt: 'Formulario de contacto de THE MATCHA.', position: 'center' },
  { id: 'blog', label: 'Blog', image: matchaScreenBlog, alt: 'Página de blog de THE MATCHA con artículos sobre matcha.', position: 'center' },
]

function MatchaPhoneCarousel({ compact = false }) {
  const { t } = useLanguage()
  const [activeScreen, setActiveScreen] = useState(0)
  const currentScreen = matchaScreens[activeScreen]
  const goToScreen = (screen) => setActiveScreen(screen)
  const showPreviousScreen = () => goToScreen((activeScreen - 1 + matchaScreens.length) % matchaScreens.length)
  const showNextScreen = () => goToScreen((activeScreen + 1) % matchaScreens.length)

  return (
    <section className={`matcha-phone${compact ? ' matcha-phone--compact' : ''}`} aria-label={t('Recorrido visual de THE MATCHA con assets originales del sitio')}>
      <div className="matcha-phone__device">
        <div className="matcha-phone__speaker" aria-hidden="true" />
        <div className="matcha-phone__viewport">
          <img key={currentScreen.id} className="matcha-phone__screen" src={currentScreen.image} alt={t(currentScreen.alt)} style={{ objectPosition: currentScreen.position }} />
          <button type="button" className="matcha-phone__tap-target" onClick={showNextScreen} aria-label={`${t('Ver la siguiente pantalla.')} ${t('Actual:')} ${t(currentScreen.label)}, ${activeScreen + 1} ${t('de')} ${matchaScreens.length}.`} />
        </div>
      </div>
      <div className="matcha-phone__controls">
        <button type="button" className="matcha-phone__arrow" onClick={showPreviousScreen} aria-label={t('Ver pantalla anterior')}>‹</button>
        <div className="matcha-phone__dots" role="group" aria-label={t('Seleccionar pantalla del recorrido')}>
          {matchaScreens.map((screen, index) => <button key={screen.id} type="button" aria-pressed={index === activeScreen} aria-label={`${t('Ver')} ${t(screen.label)}`} className={index === activeScreen ? 'is-active' : ''} onClick={() => goToScreen(index)} />)}
        </div>
        <button type="button" className="matcha-phone__arrow" onClick={showNextScreen} aria-label={t('Ver siguiente pantalla')}>›</button>
      </div>
      <p className="matcha-phone__caption" aria-live="polite">{t(currentScreen.label)}</p>
    </section>
  )
}

export default MatchaPhoneCarousel
