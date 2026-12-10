# Portafolio de Federico Vélez

Portafolio de diseño interactivo y UX/UI construido con React, JavaScript, Vite, Bootstrap y React-Bootstrap.

## Desarrollo y validación

Desde esta carpeta, en PowerShell:

```powershell
pnpm dev
pnpm lint
pnpm test
pnpm build
pnpm preview
```

Las pruebas utilizan Node y no requieren nuevas dependencias. `pnpm preview` sirve la compilación creada con `pnpm build`.

## Estructura y rutas

- `src/App.jsx`: portada y rutas. Las páginas de SH se cargan cuando se necesitan.
- `src/navigation.js` y `src/scroll.js`: historial y navegación a secciones.
- `src/components`: componentes con sus estilos. `ActionPill` e `InternalLink` se reutilizan.
- `src/components/featuredProjects.js`: proyectos de la portada.
- `src/components/projectMedia.js`: galería de SH.
- `src/heroParticles.js`: cálculo del efecto de partículas.
- `/`: portada, proyectos, sobre mí y contacto.
- `/projects/sh`: ficha del proyecto.
- `/projects/sh/case-study`: resumen web y acceso al PDF completo.
- Otras rutas ofrecen un enlace para volver al inicio.

Las anclas `/#projects` y `/#work` siguen funcionando. Antes de publicar, comprobar que el alojamiento soporte el fallback SPA definido en `public/_redirects`.

## Criterios de mantenimiento

Preservar la identidad oscura/lima, los textos principales, el cursor y las partículas del Hero, la superposición de tarjetas, el teclado y el diseño responsive. Las banderas permiten pausar el cambio y respetan movimiento reducido. Con un solo proyecto no se muestra un contador innecesario.

El PDF de SH en `src/assets` respalda su resumen web. La validación pendiente no debe presentarse como resultados medidos.

El video utilizado está en `public/videos/presentacion-sh.mp4`; la vista general de pantallas está en `public/images/sh-pantallas-figma.png`.

## Optimización pendiente

El video original (unos 17 MB) y el SVG de SH con imágenes incrustadas (unos 620 KB) siguen intactos. Una futura compresión debe comparar calidad visual y reproducción antes de sustituirlos. No se instalaron herramientas ni dependencias adicionales.

Después de cambios visuales, revisar 320, 375, 768 y 1440 px, menú móvil, teclado, galería y movimiento reducido.
