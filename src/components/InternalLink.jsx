import { navigate } from '../navigation.js'

function InternalLink({ to, onClick, children, ...props }) {
  const handleClick = (event) => {
    onClick?.(event)

    const link = event.currentTarget
    if (
      event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      (link.target && link.target !== '_self') || link.hasAttribute('download') ||
      link.origin !== window.location.origin
    ) return

    event.preventDefault()
    navigate(link.pathname + link.search + link.hash)
  }

  return <a {...props} href={to} onClick={handleClick}>{children}</a>
}

export default InternalLink
