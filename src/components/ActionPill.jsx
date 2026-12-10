import InternalLink from './InternalLink.jsx'
import './ActionPill.css'

function ActionPill({ to, href, download, target, rel, icon, arrow, children }) {
  const LinkComponent = to ? InternalLink : 'a'
  const destination = to ? { to } : { href }
  const actionArrow = arrow ?? (download ? '↓' : to ? '→' : href?.startsWith('mailto:') ? '→' : '↗')

  return (
    <LinkComponent className="action-pill" {...destination} download={download} target={target} rel={rel}>
      {icon && <span className="action-pill__leading" aria-hidden="true">{icon}</span>}
      <span className="action-pill__label">{children}</span>
      <span className="action-pill__arrow" aria-hidden="true">{actionArrow}</span>
    </LinkComponent>
  )
}

export default ActionPill
