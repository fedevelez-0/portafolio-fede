import { Col, Container, Row } from 'react-bootstrap'
import ActionPill from './ActionPill.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './Contact.css'

const contactDetails = [
  {
    label: 'Email',
    value: 'fedevelezu@hotmail.com',
    href: 'mailto:fedevelezu@hotmail.com',
  },
  {
    label: 'Teléfono',
    value: '+57 311 630 5294',
    href: 'tel:+573116305294',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/federico-velez-3997bb269',
    href: 'https://www.linkedin.com/in/federico-velez-3997bb269/',
    external: true,
  },
]

function Contact() {
  const { t } = useLanguage()
  return (
    <section id="contact" className="contact section-anchor" aria-labelledby="contact-title">
      <Container fluid="xl" className="contact__container">
        <Row className="contact__heading gy-5" data-reveal>
          <Col lg={8}>
            <p className="section-label section-label--section">{t('Contacto')}</p>
            <h2 id="contact-title">{t('¿Creamos algo')}<br />{t('juntos?')}</h2>
          </Col>
        </Row>

        <Row className="contact__body gy-5 align-items-lg-center">
          <Col lg={5}>
            <p className="contact__intro" data-reveal style={{ '--reveal-delay': '80ms' }}>
              {t('Estoy abierto a oportunidades en UX/UI, diseño interactivo y experiencias digitales.')}
            </p>
            <div className="contact__actions">
              <ActionPill
                href="mailto:fedevelezu@hotmail.com"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                }
              >
                {t('Hablemos')}
              </ActionPill>
            </div>
          </Col>

          <Col lg={5} className="ms-lg-auto">
            <address className="contact__details" data-reveal style={{ '--reveal-delay': '140ms' }}>
              {contactDetails.map(({ label, value, href, external }) => (
                <div className="contact__detail" key={label}>
                  <span className="section-label contact__detail-label">{t(label)}</span>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="contact__detail-value">{value}</span>
                    <svg className="contact__detail-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                      <path d="M4 12 12 4M6 4h6v6" />
                    </svg>
                  </a>
                </div>
              ))}
            </address>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Contact
