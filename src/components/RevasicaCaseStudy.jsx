import { useState } from 'react'
import { Container } from 'react-bootstrap'
import ProjectPath from './ProjectPath.jsx'
import screenHero from '../assets/images/revasica-screens/revasica-01-hero.png'
import screenBestSellers from '../assets/images/revasica-screens/revasica-02-mas-vendidos.png'
import screenCategories from '../assets/images/revasica-screens/revasica-03-categorias.png'
import screenOutfit from '../assets/images/revasica-screens/revasica-04-outfit.png'
import screenNavigation from '../assets/images/revasica-screens/revasica-05-navegacion.png'
import screenStore from '../assets/images/revasica-screens/revasica-06-tienda.png'
import screenCart from '../assets/images/revasica-screens/revasica-07-carrito.png'
import screenFooter from '../assets/images/revasica-screens/revasica-08-footer.png'
import './CaseStudy.css'
import './RevasicaCaseStudy.css'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const sections = [
  {
    id: 'revasica-contexto', label: 'Contexto del proyecto', summary: 'Un encargo real para replantear la experiencia digital de una marca de ropa de Medellín.', visual: screenHero,
    title: 'Una nueva tienda para una identidad más sólida',
    paragraphs: [
      'REVÁSICA es una marca de ropa de Medellín que buscaba reemplazar su experiencia de tienda online anterior por una propuesta con una identidad digital más alineada con la marca y un recorrido de compra renovado.',
      'El trabajo se plantea como un rediseño UX/UI y una reconstrucción e-commerce: la dirección visual, la estructura de navegación y la arquitectura tecnológica se definieron para dar más control sobre la experiencia sin complicar la administración comercial.',
    ],
  },
  {
    id: 'revasica-wordpress', label: 'Situación inicial: WordPress', summary: 'La tienda existente requería una renovación visual y una administración más sencilla.', visual: screenNavigation,
    title: 'Cambiar la experiencia sin asumir problemas no documentados',
    paragraphs: [
      'La tienda anterior estaba desarrollada en WordPress. El cliente expresó la necesidad de renovar la experiencia visual, mejorar el recorrido de navegación y contar con una administración comercial más sencilla.',
      'El caso no atribuye fallas técnicas específicas a esa implementación anterior. El punto de partida fue una necesidad de rediseño y una plataforma que permitiera actualizar el catálogo con menor dependencia del desarrollador.',
    ],
  },
  {
    id: 'revasica-objetivos', label: 'Objetivos del rediseño', summary: 'Una experiencia editorial, adaptable y más clara para explorar el catálogo.', visual: screenCategories,
    title: 'Criterios para orientar la propuesta',
    paragraphs: ['La propuesta se organizó alrededor de cinco objetivos de producto y experiencia:'],
    items: [
      'Modernizar la identidad digital de la marca.',
      'Mejorar la organización visual del catálogo.',
      'Facilitar la exploración de productos y categorías.',
      'Construir una experiencia adaptable a distintos tamaños de pantalla.',
      'Simplificar la gestión comercial para el cliente.',
    ],
  },
  {
    id: 'revasica-headless', label: 'Decisión tecnológica: Shopify Headless', summary: 'Separar la administración comercial de la libertad de diseño del frontend.', visual: screenStore,
    title: 'Responsabilidades separadas, no resultados supuestos',
    paragraphs: [
      'Se eligió Shopify como plataforma de comercio y administración, junto con un frontend independiente desarrollado en Astro. La decisión busca equilibrar la gestión del cliente con la flexibilidad de una experiencia diseñada a medida.',
      'Shopify queda planteado para la administración comercial, la gestión del catálogo y las herramientas de operación según las integraciones realmente implementadas. Astro concentra la estructura del frontend, el diseño y la presentación, la navegación, los componentes visuales y la personalización de la experiencia.',
      'Esta separación describe una decisión arquitectónica; no constituye por sí sola una afirmación sobre rendimiento, SEO, conversión o integraciones de producción.',
    ],
  },
  {
    id: 'revasica-arquitectura', label: 'Arquitectura de información', summary: 'Entradas claras hacia tienda, colecciones, marca y categorías de prendas.', visual: screenNavigation,
    title: 'Descubrimiento desde la navegación principal',
    paragraphs: [
      'La estructura principal contempla Tienda, Colecciones y Nosotros, con accesos a Hombre, Mujer y categorías de prendas. Esta jerarquía busca hacer reconocibles las rutas de exploración sin convertir el catálogo en una lista difícil de recorrer.',
      'La navegación visible en las capturas articula categorías y subcategorías para que la persona pueda comenzar por una colección, un perfil de uso o una prenda específica.',
    ],
  },
  {
    id: 'revasica-direccion-visual', label: 'Dirección visual', summary: 'Blanco y negro, fotografía editorial y espacios amplios para dejar respirar la marca.', visual: screenHero,
    title: 'Una interfaz minimalista con la imagen como protagonista',
    paragraphs: [
      'La propuesta utiliza blanco y negro, fotografía editorial, tipografía protagonista y composiciones de amplio respiro. Los elementos gráficos de identidad acompañan la interfaz sin competir con la ropa ni con el recorrido de compra.',
      'La identidad se aplica con una relación deliberada entre superficies claras, bloques oscuros y fotografías de gran formato para sostener un tono sobrio y contemporáneo.',
    ],
  },
  {
    id: 'revasica-home', label: 'Home y descubrimiento', summary: 'Un recorrido editorial que pasa del hero a categorías, selección y cierre de marca.', visual: screenOutfit,
    title: 'Bloques para orientar una primera exploración',
    paragraphs: [
      'El hero editorial presenta la identidad de REVÁSICA y abre la experiencia. A continuación, los bloques de más vendidos, categorías Hombre/Mujer y Elige tu outfit ofrecen distintos puntos de entrada al descubrimiento.',
      'El footer recoge información, contacto y redes para cerrar el recorrido. Las capturas documentan la estructura visual actual, sin inferir métricas de uso o conversión.',
    ],
  },
  {
    id: 'revasica-catalogo', label: 'Catálogo y tarjetas de producto', summary: 'Tarjetas, precios, variantes y categorías presentadas como estados de demostración.', visual: screenStore,
    title: 'Diseñar el catálogo sin confundir demostraciones con inventario',
    paragraphs: [
      'El catálogo muestra una estructura de tarjetas con nombre, precio, variantes y categorías. Estos elementos sirven para revisar la jerarquía de información y la exploración de prendas dentro de la propuesta.',
      'Las capturas incluyen estados de demostración y fotografías definitivas de catálogo pendientes. Por eso los productos de prueba no se presentan como inventario real ni como disponibilidad comercial confirmada.',
    ],
  },
  {
    id: 'revasica-carrito', label: 'Carrito y experiencia de compra', summary: 'Un panel lateral hace visible el estado del recorrido de compra sin abandonar la página.', visual: screenCart,
    title: 'Un estado de interfaz documentado, no un checkout confirmado',
    paragraphs: [
      'El carrito lateral aparece como un estado que mantiene el contexto de la página y comunica el contenido de la bolsa, una acción para explorar la selección y un mensaje cuando está vacía.',
      'No se dispone del código del e-commerce externo dentro de este repositorio para verificar qué acciones están conectadas a Shopify. Por lo tanto, este caso no afirma pagos, pedidos, checkout ni integraciones comerciales productivas.',
    ],
  },
  {
    id: 'revasica-responsive', label: 'Diseño responsive', summary: 'La propuesta está planteada para adaptar navegación, hero, catálogo, tarjetas y carrito.', visual: screenCategories,
    title: 'Una interfaz pensada para variar con el espacio disponible',
    paragraphs: [
      'El alcance incluye diseño responsive para la navegación, el hero, las categorías, el catálogo, las tarjetas y el carrito. La intención es conservar rutas de exploración claras al pasar entre formatos de pantalla.',
      'Las capturas suministradas documentan estados del sitio provisional; no se usan para afirmar implementaciones adicionales que no puedan verificarse desde este portafolio.',
    ],
  },
  {
    id: 'revasica-componentes', label: 'Componentes y desarrollo', summary: 'Astro organiza una capa de frontend independiente sobre la administración comercial propuesta.', visual: screenBestSellers,
    title: 'Una base preparada para personalizar la experiencia',
    paragraphs: [
      'La propuesta define Astro para estructurar el frontend, la navegación, los componentes visuales y la presentación editorial. Shopify Headless se plantea como la capa de comercio y administración para el cliente.',
      'No se inventan dependencias ni detalles de implementación: el código fuente del sitio externo no forma parte de este repositorio. Las responsabilidades aquí descritas corresponden a la arquitectura declarada para el proyecto.',
    ],
  },
  {
    id: 'revasica-estado', label: 'Estado y siguientes pasos', summary: 'Dirección visual y estructura aprobadas; catálogo e integraciones siguen en evolución.', visual: screenFooter,
    title: 'Un proyecto en desarrollo con alcance claro',
    paragraphs: [
      'La estructura y la dirección visual fueron aprobadas por el cliente, y existe un sitio provisional para revisar la propuesta. El proyecto permanece en desarrollo.',
      'Los siguientes pasos incluyen completar el catálogo definitivo y confirmar las integraciones comerciales que correspondan. No se presentan resultados de ventas, conversión o pruebas de usabilidad porque no fueron suministrados.',
    ],
  },
]

function RevasicaCaseStudy() {
  const { t } = useLanguage()
  const [expandedSection, setExpandedSection] = useState(null)

  return (
    <main id="main-content" className="sh-case-study revasica-case-study">
      <Container fluid="xl" className="sh-case-study__container">
        <ProjectPath current="case-study" projectName="REVÁSICA" projectHref="/projects/revasica" />
        <header className="sh-case-study__header revasica-case-study__header">
          <div className="sh-case-study__header-copy">
            <h1>{t('REVÁSICA — Rediseño e-commerce con Shopify Headless')}</h1>
            <p className="sh-case-study__intro">{t('Una experiencia de moda más personalizada, con una arquitectura que separa la libertad de diseño de la administración comercial.')}</p>
          </div>
        </header>

        <dl className="sh-case-study__facts revasica-case-study__facts">
          <div><dt className="section-label">{t('Rol')}</dt><dd>{t('UX/UI Design · Frontend · Arquitectura headless')}</dd></div>
          <div><dt className="section-label">{t('Plataforma')}</dt><dd>{t('E-commerce web responsive')}</dd></div>
          <div><dt className="section-label">Frontend</dt><dd>Astro</dd></div>
          <div><dt className="section-label">{t('Comercio y administración')}</dt><dd>Shopify Headless</dd></div>
          <div><dt className="section-label">{t('Sitio provisional')}</dt><dd><a href="https://master.revasica.pages.dev/" target="_blank" rel="noopener noreferrer">master.revasica.pages.dev</a></dd></div>
          <div><dt className="section-label">{t('Estado')}</dt><dd>{t('En desarrollo')}</dd></div>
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
      </Container>
    </main>
  )
}

export default RevasicaCaseStudy
