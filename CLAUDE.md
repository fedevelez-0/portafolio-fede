# CLAUDE.md — Portafolio de Federico Vélez

Claude Code lee este archivo al abrir el proyecto. Complementa a @AGENTS.md (stack y convenciones) y @README.md (estructura).
Si algo de AGENTS.md contradice este archivo, manda este: AGENTS.md describe una identidad visual anterior (oscura/lima); la actual es clara (`--page-bg #F8F7F3`) con acento azul (`--accent-primary #2457FF`).

## Cómo responder
- Siempre en español, claro y directo.
- Antes de asumir algo importante que no esté en el código, pregunta.
- Al terminar un cambio, explica qué archivos cambiaron y por qué, en pocas líneas.

## Reglas del proyecto
- No reconstruir desde cero ni cambiar decisiones existentes sin justificarlo.
- Respetar el alcance exacto de cada pedido.
- No inventar recursos, métricas, enlaces, capturas ni testimonios. No crear PDFs de CV falsos.
- No agregar librerías si CSS o JavaScript del proyecto alcanzan.
- No afirmar que algo está terminado sin comprobarlo en el código y en el navegador.
- Accesibilidad WCAG 2.2 AA: HTML semántico, foco visible, teclado, `aria` correctos, `prefers-reduced-motion`. Todo lo que se mueva solo necesita control de pausa (WCAG 2.2.2).
- Textos visibles en ES y EN: la home usa `src/i18n/translations.js` con `t('texto en español')`; la página "Cómo trabajo" usa `src/content/howIWork.js` con `{ es, en }`.

## Diseño
- Cada sección debe caber completa en una sola vista de pantalla (probar 1440×900, 1366×768 y 1280×720), sin cortes ni scroll interno. Usar títulos compactos o columnas; aceptar scroll solo si es imposible evitarlo.
- Revisar también en móvil (390 px de ancho): sin scroll horizontal.
- Movimiento con sentido, no de relleno: solo `transform`/`translate`/`opacity`, curvas `var(--ease-out)` y `var(--ease-in-out)` de `src/index.css`, animaciones de UI de menos de 300 ms, hover solo dentro de `@media (hover: hover) and (pointer: fine)`.
- Aparición al hacer scroll: agregar `data-reveal` (y opcional `style={{ '--reveal-delay': '80ms' }}`); lo maneja `src/reveal.js`.

## Flujo de trabajo
1. Trabajar en una rama, nunca directo en `main`.
2. Hacer el cambio y verlo en `pnpm dev` (http://localhost:5173) junto a Federico.
3. Antes de subir: `pnpm lint`, `pnpm test` y `pnpm build` sin errores.
4. Subir la rama y abrir un Pull Request: Netlify genera un Deploy Preview.
5. Publicar en producción (merge a `main`) solo cuando Federico lo apruebe explícitamente.

## Estado (10 dic 2026)
- Producción: `main` con la página "Cómo trabajo" (`/como-trabajo` y `/how-i-work`).
- Rama `feat/mapa-y-stack` (PR #4, sin publicar):
  - Globo (`CobeGlobe.jsx`): giro lento continuo; la ciudad de frente abre su popup y se cierra al pasar.
  - Carrusel de proyectos con avance automático cada 7 s, barra de progreso y botón de pausa.
  - Explicaciones al tocar las pastillas del stack.
  - Sistema de aparición al hacer scroll.
- Pendiente:
  - Decidir el reemplazo del carrusel de proyectos. Opciones: lista editorial "Trabajo seleccionado", índice con imagen que sigue el cursor, tarjetas apiladas al hacer scroll o riel horizontal nativo.
  - Confirmar si Genius Sports, Teens for Migrants y Londres van en el globo.
  - Bloque "Recursos que uso" (desde Notion) dentro de Stack.
  - Optimizar imágenes (el sitio pesa unos 70 MB).
  - La sección Stack se pasa 14 px en 1280×720.
