import sinBriefCardBackground from '../assets/images/sinbrief-card-background.webp'
import matchaBanner from '../assets/images/the-matcha-tea.webp'
import revasicaCardBackground from '../assets/images/revasica-card-background.png'

const featuredProjects = [
  {
    id: 'sinbrief',
    title: 'SINBRIEF',
    description: 'Sitio web de portafolio y cotización para una agencia audiovisual emergente de Medellín, creado a partir de investigación de usuarios, estrategia y diseño UX/UI.',
    tags: ['UX Research', 'UX/UI Design', 'Product Design', 'React + Vite'],
    showLogo: false,
    backgroundImage: sinBriefCardBackground,
    theme: {
      surface: '#21171A',
      visualBg: '#21171A',
      accentColor: '#2457FF',
      overlay: 'linear-gradient(90deg, rgba(7, 5, 6, 0.84) 0%, rgba(7, 5, 6, 0.78) 37%, rgba(7, 5, 6, 0.52) 61%, rgba(7, 5, 6, 0.24) 82%, rgba(7, 5, 6, 0.12) 100%)',
      mobileOverlay: 'linear-gradient(90deg, rgba(7, 5, 6, 0.88) 0%, rgba(7, 5, 6, 0.8) 57%, rgba(7, 5, 6, 0.46) 100%)',
      backgroundPosition: 'center',
      mobileBackgroundPosition: '58% center',
    },
    href: '/projects/sinbrief',
  },
  {
    id: 'the-matcha',
    title: 'THE MATCHA',
    description: 'Marca digital-first y e-commerce de matcha premium importado desde Japón, desarrollada end-to-end desde branding y UX/UI hasta su implementación en WordPress.',
    tags: ['UX/UI Design', 'Branding', 'E-commerce', 'Responsive Design', 'WordPress'],
    showLogo: false,
    backgroundImage: matchaBanner,
    theme: {
      surface: '#EFEBE2',
      visualBg: '#363F2A',
      accentColor: '#2457FF',
      overlay: 'linear-gradient(90deg, rgba(36, 46, 27, 0.98) 0%, rgba(36, 46, 27, 0.96) 48%, rgba(36, 46, 27, 0.56) 68%, rgba(36, 46, 27, 0.1) 100%)',
      mobileOverlay: 'linear-gradient(90deg, rgba(36, 46, 27, 0.98) 0%, rgba(36, 46, 27, 0.93) 68%, rgba(36, 46, 27, 0.56) 100%)',
      backgroundPosition: 'center',
      mobileBackgroundPosition: '62% center',
      logoFilter: 'invert(92%) sepia(12%) saturate(515%) hue-rotate(2deg) brightness(108%) contrast(90%)',
    },
    href: '/projects/the-matcha',
  },
  {
    id: 'revasica',
    title: 'REVÁSICA',
    description: 'Rediseño de un e-commerce de moda con una experiencia editorial personalizada, desarrollado con Astro y Shopify Headless para combinar libertad de diseño y facilidad de administración.',
    tags: ['UX/UI Design', 'E-commerce', 'Headless Commerce', 'Astro + Shopify'],
    showLogo: false,
    backgroundImage: revasicaCardBackground,
    theme: {
      surface: '#171717',
      visualBg: '#171717',
      accentColor: '#2457FF',
      overlay: 'linear-gradient(90deg, rgba(8, 8, 8, 0.92) 0%, rgba(8, 8, 8, 0.83) 43%, rgba(8, 8, 8, 0.52) 67%, rgba(8, 8, 8, 0.18) 100%)',
      mobileOverlay: 'linear-gradient(90deg, rgba(8, 8, 8, 0.93) 0%, rgba(8, 8, 8, 0.82) 62%, rgba(8, 8, 8, 0.48) 100%)',
      backgroundPosition: 'center',
      mobileBackgroundPosition: '56% center',
    },
    href: '/projects/revasica',
  },
]

export default featuredProjects
