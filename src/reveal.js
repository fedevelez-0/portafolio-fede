// Aparición suave de bloques al entrar en pantalla (una sola vez por elemento).
// Marca un elemento con data-reveal y, opcionalmente, style={{ '--reveal-delay': '80ms' }}.
// Sin JavaScript o con movimiento reducido, el contenido se muestra normal.
export function initReveal() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const root = document.documentElement
  root.classList.add('has-reveal')

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.setAttribute('data-visible', '')
      observer.unobserve(entry.target)
    })
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })

  const scan = () => {
    document.querySelectorAll('[data-reveal]:not([data-visible])').forEach(element => observer.observe(element))
  }

  scan()
  // Las páginas se cargan bajo demanda: se vigilan los bloques nuevos que aparecen.
  const mutations = new MutationObserver(scan)
  mutations.observe(document.getElementById('root') ?? document.body, { childList: true, subtree: true })

  return () => {
    observer.disconnect()
    mutations.disconnect()
    root.classList.remove('has-reveal')
  }
}
