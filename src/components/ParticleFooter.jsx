import { useEffect, useRef } from 'react'
import './ParticleFooter.css'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function ParticleFooter() {
  const { t } = useLanguage()
  const canvasRef = useRef(null)
  const pointerRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const section = canvas?.closest('.particle-footer')
    if (!canvas || !section) return undefined

    const context = canvas.getContext('2d', { alpha: true })
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animationFrame = 0
    let particles = []
    let isVisible = false
    let startedAt = 0

    const getTextLines = (width) => width < 600 ? ['Federico', 'Vélez'] : ['Federico Vélez']

    const setFont = (target, size) => {
      target.font = `500 ${size}px ${getComputedStyle(document.body).fontFamily}`
      target.textAlign = 'center'
      target.textBaseline = 'middle'
    }

    const drawStaticText = (width, height, lines, fontSize) => {
      context.clearRect(0, 0, width, height)
      context.fillStyle = 'rgba(23, 23, 23, 0.9)'
      setFont(context, fontSize)
      const lineHeight = lines.length > 1 ? fontSize * 0.92 : 0
      lines.forEach((line, index) => context.fillText(line, width / 2, height / 2 + (index - (lines.length - 1) / 2) * lineHeight))
    }

    const createParticles = () => {
      const bounds = canvas.getBoundingClientRect()
      const width = Math.max(1, Math.floor(bounds.width))
      const height = Math.max(1, Math.floor(bounds.height))
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * pixelRatio)
      canvas.height = Math.floor(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      const lines = getTextLines(width)
      let fontSize = Math.min(190, width * 0.17)
      setFont(context, fontSize)
      const widestLine = Math.max(...lines.map(line => context.measureText(line).width))
      fontSize *= Math.min(1, (width * 0.9) / widestLine)

      if (reducedMotion.matches) {
        drawStaticText(width, height, lines, fontSize)
        return
      }

      const source = document.createElement('canvas')
      source.width = width
      source.height = height
      const sourceContext = source.getContext('2d', { willReadFrequently: true })
      setFont(sourceContext, fontSize)
      sourceContext.fillStyle = '#fff'
      const lineHeight = lines.length > 1 ? fontSize * 0.92 : 0
      lines.forEach((line, index) => sourceContext.fillText(line, width / 2, height / 2 + (index - (lines.length - 1) / 2) * lineHeight))

      const pixels = sourceContext.getImageData(0, 0, width, height).data
      const step = width < 600 ? 5 : 7
      particles = []
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          if (pixels[(y * width + x) * 4 + 3] < 128) continue
          const direction = Math.random() * Math.PI * 2
          const distance = 30 + Math.random() * 120
          particles.push({
            baseX: x,
            baseY: y,
            x: x + Math.cos(direction) * distance,
            y: y + Math.sin(direction) * distance,
            velocityX: 0,
            velocityY: 0,
            size: Math.random() > 0.92 ? 3 : 1.9,
          })
        }
      }
      startedAt = performance.now()
    }

    const render = (time) => {
      if (!isVisible || reducedMotion.matches) return
      const width = canvas.width / Math.min(window.devicePixelRatio || 1, 2)
      const height = canvas.height / Math.min(window.devicePixelRatio || 1, 2)
      const settle = Math.min(1, (time - startedAt) / 1150)
      context.clearRect(0, 0, width, height)

      particles.forEach((particle) => {
        const pointer = pointerRef.current
        let forceX = (particle.baseX - particle.x) * 0.022
        let forceY = (particle.baseY - particle.y) * 0.022
        let interaction = 0
        if (pointer) {
          const deltaX = particle.x - pointer.x
          const deltaY = particle.y - pointer.y
          const distance = Math.hypot(deltaX, deltaY) || 1
          if (distance < 115) {
            interaction = 1 - distance / 115
            const force = interaction * 3.2
            forceX += (deltaX / distance) * force
            forceY += (deltaY / distance) * force
          }
        }
        particle.velocityX = (particle.velocityX + forceX) * 0.84
        particle.velocityY = (particle.velocityY + forceY) * 0.84
        particle.x += particle.velocityX
        particle.y += particle.velocityY
        const alpha = 0.6 + settle * 0.30
        context.fillStyle = interaction > 0 ? '#2457FF' : `rgba(23, 23, 23, ${alpha})`
        context.fillRect(particle.x, particle.y, particle.size, particle.size)
      })
      animationFrame = window.requestAnimationFrame(render)
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      if (isVisible && !reducedMotion.matches) {
        window.cancelAnimationFrame(animationFrame)
        animationFrame = window.requestAnimationFrame(render)
      }
    }, { threshold: 0.15 })

    const handleResize = () => {
      window.cancelAnimationFrame(animationFrame)
      createParticles()
      if (isVisible && !reducedMotion.matches) animationFrame = window.requestAnimationFrame(render)
    }
    const handleMotionChange = () => handleResize()

    createParticles()
    observer.observe(section)
    window.addEventListener('resize', handleResize)
    reducedMotion.addEventListener('change', handleMotionChange)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      observer.disconnect()
      window.removeEventListener('resize', handleResize)
      reducedMotion.removeEventListener('change', handleMotionChange)
    }
  }, [])

  const updatePointer = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerRef.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
  }

  return (
    <footer className="particle-footer" aria-labelledby="particle-footer-title">
      <p className="section-label section-label--section">{t('Hasta pronto')}</p>
      <h2 id="particle-footer-title" className="visually-hidden">Federico Vélez</h2>
      <canvas ref={canvasRef} className="particle-footer__canvas" aria-hidden="true" onPointerMove={updatePointer} onPointerLeave={() => { pointerRef.current = null }} />
      <p className="particle-footer__note">{t('Diseño interactivo · UX/UI · Sistemas visuales')}</p>
    </footer>
  )
}

export default ParticleFooter
