// Contenido de la página "Cómo trabajo" en español e inglés.
// Cada idioma tiene la misma estructura; los componentes solo leen content[language].

const shared = {
  build: [
    { id: 'web', icon: 'browser' },
    { id: 'apps', icon: 'app' },
    { id: 'crm', icon: 'workspace' },
    { id: 'booking', icon: 'calendar' },
    { id: 'commerce', icon: 'bag' },
    { id: 'admin', icon: 'gauge' },
  ],
}

const es = {
  meta: {
    title: 'Cómo trabajo | Federico Vélez',
    description: 'Proceso, auditorías y stack de Federico Vélez: diseño UX/UI y desarrollo frontend asistido por IA, de la idea a producción.',
  },
  breadcrumb: { home: 'Inicio', current: 'Cómo trabajo' },
  hero: {
    label: 'Cómo trabajo',
    title: 'Diseño, construyo y audito productos digitales.',
    intro: 'Diseñador UX/UI con perfil técnico: llevo cada proyecto del user flow al código en producción. Uso IA para ir más rápido, pero cada decisión pasa por mi revisión.',
    jump: 'Ir a',
    sections: [
      { id: 'que-construyo', label: 'Qué construyo' },
      { id: 'proceso', label: 'Proceso' },
      { id: 'auditorias', label: 'Auditorías' },
      { id: 'panel', label: 'Panel de calidad' },
      { id: 'stack', label: 'Stack' },
      { id: 'ia', label: 'IA en mi flujo' },
    ],
  },
  build: {
    label: 'Qué construyo',
    title: 'Diseño y desarrollo de punta a punta.',
    items: {
      web: { title: 'Sitios web y landing pages', text: 'Rápidos, responsive y listos para SEO, con dirección visual propia.', example: 'SinBrief · este portafolio' },
      apps: { title: 'Aplicativos web', text: 'Estados, formularios, autenticación y datos reales en producción.', example: 'React + Vite · Next.js' },
      crm: { title: 'CRM y workspaces internos', text: 'Clientes, tareas, calendarios y flujos del equipo en un solo lugar.', example: 'Supabase · Firebase' },
      booking: { title: 'Motores de reserva', text: 'Disponibilidad, selección y confirmación en los mínimos pasos.', example: 'Flujos de agendamiento' },
      commerce: { title: 'E-commerce', text: 'Tiendas editoriales con Shopify Headless o WordPress.', example: 'REVÁSICA · THE MATCHA' },
      admin: { title: 'Paneles con calidad integrada', text: 'El administrador ve su SEO, accesibilidad y rendimiento, con recomendaciones.', example: 'Ver demo abajo' },
    },
  },
  process: {
    label: 'Proceso',
    title: 'Dos rutas, según lo que el proyecto necesite.',
    intro: 'No todo proyecto necesita pasar por Figma. Elijo según qué tan definido está el producto y cuántas personas deben aprobarlo.',
    start: { title: 'Entender', text: 'Brief, usuarios y referentes. Arquitectura de información y user flow en Miro.' },
    routes: [
      {
        id: 'a',
        tag: 'Ruta A',
        title: 'Figma primero',
        when: 'Producto nuevo, sin referentes o con varias personas que aprueban.',
        steps: ['Wireframes y exploración', 'UI final y prototipo en Figma', 'Figma Make, plugins y MCP con Claude', 'Handoff y desarrollo'],
      },
      {
        id: 'b',
        tag: 'Ruta B',
        title: 'Código primero',
        when: 'Hay referentes, idea visual clara y user flow definido.',
        steps: ['Prototipo funcional en código', 'Iteraciones en el navegador real', 'Ajuste de detalle hasta el final', 'Responsive y estados desde el día uno'],
      },
    ],
    end: [
      { title: 'Auditar', text: 'Revisión en tres capas antes de publicar.' },
      { title: 'Publicar', text: 'GitHub y despliegue automático, con revisión en cada cambio.' },
    ],
  },
  audit: {
    label: 'Auditorías',
    title: 'Auditoría en tres capas.',
    layers: [
      { step: '01', title: 'Auditoría profunda asistida por IA', text: 'Skills especializadas en heurísticas UX/UI, WCAG, SEO técnico y OWASP me dan un mapa priorizado de problemas.' },
      { step: '02', title: 'Recorrido experto manual', text: 'Recorro el producto como usuario y como diseñador exigente.', checklist: ['Botones y enlaces funcionan', 'Cada interacción da feedback', 'Menos pasos hacia el objetivo', 'Alineación y jerarquía coherentes', 'Consistencia entre páginas'] },
      { step: '03', title: 'Verificación cruzada con agentes', text: 'Agentes de IA repiten el recorrido por su cuenta. Es una doble confirmación, no un reemplazo de mi criterio.' },
    ],
    typesTitle: 'Qué audito',
    types: [
      { title: 'UX/UI', text: 'Heurísticas, flujos y jerarquía.' },
      { title: 'Accesibilidad', text: 'WCAG 2.2, teclado y contraste.' },
      { title: 'SEO', text: 'Metadatos, semántica e indexación.' },
      { title: 'Rendimiento', text: 'Core Web Vitals y peso.' },
      { title: 'Seguridad', text: 'OWASP Top 10 y dependencias.' },
    ],
  },
  panel: {
    label: 'Panel de calidad',
    title: 'La calidad también se le entrega al cliente.',
    intro: 'En las plataformas que entrego puedo incluir un módulo para el administrador: la calificación de cada área y recomendaciones concretas para mejorarla.',
    demo: 'Demo con datos de ejemplo',
    tablist: 'Áreas del panel de calidad',
    scoreOf: 'de 100',
    recommendationsTitle: 'Recomendaciones',
    legendTitle: 'Cómo leer el puntaje',
    legend: [
      { range: '90–100', label: 'Bien', tone: 'good' },
      { range: '50–89', label: 'Por mejorar', tone: 'average' },
      { range: '0–49', label: 'Crítico', tone: 'poor' },
    ],
    categories: [
      { id: 'performance', label: 'Rendimiento', score: 78, summary: 'Carga bien, pero las imágenes pesan más de lo necesario.', items: ['Convertir imágenes PNG a WebP o AVIF', 'Cargar de forma diferida las imágenes fuera de pantalla', 'Reducir el JavaScript que se carga en la página inicial'] },
      { id: 'accessibility', label: 'Accesibilidad', score: 96, summary: 'Muy buen nivel. Quedan detalles menores.', items: ['Añadir texto alternativo a 2 imágenes decorativas', 'Aumentar el contraste de un texto secundario'] },
      { id: 'practices', label: 'Buenas prácticas', score: 100, summary: 'Todo en orden.', items: ['Sin acciones pendientes'] },
      { id: 'seo', label: 'SEO', score: 84, summary: 'Bien indexado, pero faltan metadatos para compartir.', items: ['Agregar imagen Open Graph para redes', 'Escribir descripciones únicas por página', 'Generar un sitemap.xml'] },
      { id: 'security', label: 'Seguridad', score: 88, summary: 'Sin riesgos graves; conviene reforzar encabezados.', items: ['Configurar Content-Security-Policy', 'Actualizar 1 dependencia con aviso de seguridad'] },
    ],
  },
  stack: {
    label: 'Stack',
    title: 'Herramientas elegidas por el problema.',
    choiceTitle: 'Cuándo uso qué',
    choices: [
      { tech: 'React + Vite', when: 'Mi base para apps interactivas, prototipos en código y sitios donde pesa la experiencia.' },
      { tech: 'Next.js', when: 'SEO crítico con contenido que cambia, o servidor y autenticación en el mismo proyecto.' },
      { tech: 'Astro + Shopify Headless', when: 'E-commerce editorial con libertad visual y administración sencilla.' },
      { tech: 'WordPress', when: 'El cliente necesita editar contenido y productos por su cuenta.' },
    ],
    layersTitle: 'Stack por capas',
    layers: [
      { title: 'Diseño', items: ['Figma', 'Figma Make', 'Plugins de Figma', 'MCP de Figma', 'Miro', 'Adobe Creative Cloud', 'Photoshop', 'Canva'] },
      { title: 'Frontend', items: ['React', 'Vite', 'Next.js', 'Astro', 'JavaScript', 'HTML y CSS', 'Bootstrap', 'Framer Motion'] },
      { title: 'Commerce y CMS', items: ['Shopify Headless', 'WordPress'] },
      { title: 'Datos y backend', items: ['Supabase', 'Firebase'] },
      { title: 'Hosting e infraestructura', items: ['Netlify', 'Cloudflare', 'Hostinger', 'Firebase Hosting', 'GitHub'] },
      { title: 'IA', items: ['Claude', 'Claude Code', 'Codex', 'ChatGPT'] },
      { title: 'Video', items: ['Higgsfield', 'Adobe Premiere y After Effects'] },
    ],
  },
  ai: {
    label: 'IA en mi flujo',
    title: 'La IA acelera. El criterio sigue siendo mío.',
    principles: [
      { title: 'Contexto antes que prompts', text: 'Cada proyecto arranca con objetivos, identidad y restricciones claras.' },
      { title: 'Skills especializadas', text: 'Criterios de diseño, accesibilidad, SEO y seguridad, no adivinanzas.' },
      { title: 'Revisión y pruebas', text: 'Lint, pruebas, build y revisión visual antes de publicar.' },
    ],
    skillsTitle: 'Skills que uso',
    skills: [
      { name: 'Impeccable', text: 'Crítica y pulido de interfaces.' },
      { name: 'Frontend Design', text: 'Dirección visual con intención.' },
      { name: 'Emil Kowalski', text: 'Microinteracciones y animación.' },
      { name: 'Claude SEO', text: 'Auditoría técnica de SEO.' },
      { name: 'AccessLint', text: 'Revisión de accesibilidad WCAG.' },
      { name: 'OWASP Security', text: 'Seguridad con OWASP Top 10.' },
      { name: 'Lyra', text: 'Optimización de prompts.' },
      { name: 'Humanizer', text: 'Copy natural, sin tono de IA.' },
    ],
    promptTitle: 'Así estructuro un prompt',
    promptParts: [
      { key: 'Rol', value: 'Senior UX/UI Designer y Frontend Developer.' },
      { key: 'Contexto', value: 'Portafolio en React + Vite; azul #2457FF solo para interacción.' },
      { key: 'Tarea', value: 'Ajustar el carrusel a 3 proyectos.' },
      { key: 'Restricciones', value: 'No cambiar dimensiones ni navegación por teclado.' },
      { key: 'Criterios de aceptación', value: 'Loop infinito; lint y build sin errores.' },
    ],
  },
  cta: {
    title: '¿Hablamos de tu próximo producto?',
    projects: 'Ver proyectos',
    contact: 'Contactarme',
  },
}

const en = {
  meta: {
    title: 'How I work | Federico Vélez',
    description: 'Process, audits and stack of Federico Vélez: UX/UI design and AI-assisted frontend development, from idea to production.',
  },
  breadcrumb: { home: 'Home', current: 'How I work' },
  hero: {
    label: 'How I work',
    title: 'I design, build and audit digital products.',
    intro: 'UX/UI designer with a technical edge: I take each project from user flow to code in production. I use AI to move faster, but every decision goes through my review.',
    jump: 'Jump to',
    sections: [
      { id: 'que-construyo', label: 'What I build' },
      { id: 'proceso', label: 'Process' },
      { id: 'auditorias', label: 'Audits' },
      { id: 'panel', label: 'Quality panel' },
      { id: 'stack', label: 'Stack' },
      { id: 'ia', label: 'AI in my workflow' },
    ],
  },
  build: {
    label: 'What I build',
    title: 'Design and development, end to end.',
    items: {
      web: { title: 'Websites and landing pages', text: 'Fast, responsive and SEO-ready, with their own visual direction.', example: 'SinBrief · this portfolio' },
      apps: { title: 'Web applications', text: 'States, forms, authentication and real data in production.', example: 'React + Vite · Next.js' },
      crm: { title: 'CRMs and internal workspaces', text: 'Clients, tasks, calendars and team workflows in one place.', example: 'Supabase · Firebase' },
      booking: { title: 'Booking engines', text: 'Availability, selection and confirmation in the fewest steps.', example: 'Scheduling flows' },
      commerce: { title: 'E-commerce', text: 'Editorial stores with Shopify Headless or WordPress.', example: 'REVÁSICA · THE MATCHA' },
      admin: { title: 'Panels with built-in quality', text: 'Admins see their SEO, accessibility and performance, with recommendations.', example: 'See the demo below' },
    },
  },
  process: {
    label: 'Process',
    title: 'Two routes, depending on what the project needs.',
    intro: 'Not every project needs Figma. I choose based on how defined the product is and how many people need to approve it.',
    start: { title: 'Understand', text: 'Brief, users and references. Information architecture and user flow in Miro.' },
    routes: [
      {
        id: 'a',
        tag: 'Route A',
        title: 'Figma first',
        when: 'New product, no references, or several people to approve.',
        steps: ['Wireframes and exploration', 'Final UI and prototype in Figma', 'Figma Make, plugins and MCP with Claude', 'Handoff and development'],
      },
      {
        id: 'b',
        tag: 'Route B',
        title: 'Code first',
        when: 'References, a clear visual idea and a defined user flow.',
        steps: ['Working prototype in code', 'Iterations in the real browser', 'Detail refinement to the end', 'Responsive and states from day one'],
      },
    ],
    end: [
      { title: 'Audit', text: 'Three-layer audit before launch.' },
      { title: 'Ship', text: 'GitHub and automatic deploys, with every change reviewed.' },
    ],
  },
  audit: {
    label: 'Audits',
    title: 'A three-layer audit.',
    layers: [
      { step: '01', title: 'In-depth AI-assisted audit', text: 'Skills specialized in UX/UI heuristics, WCAG, technical SEO and OWASP give me a prioritized map of issues.' },
      { step: '02', title: 'Expert manual walkthrough', text: 'I walk through the product as a user and as a demanding designer.', checklist: ['Buttons and links work', 'Every interaction gives feedback', 'Fewer steps to the goal', 'Consistent alignment and hierarchy', 'Consistency across pages'] },
      { step: '03', title: 'Cross-check with agents', text: 'AI agents repeat the walkthrough on their own. A second confirmation, not a replacement for my judgment.' },
    ],
    typesTitle: 'What I audit',
    types: [
      { title: 'UX/UI', text: 'Heuristics, flows and hierarchy.' },
      { title: 'Accessibility', text: 'WCAG 2.2, keyboard and contrast.' },
      { title: 'SEO', text: 'Metadata, semantics and indexing.' },
      { title: 'Performance', text: 'Core Web Vitals and weight.' },
      { title: 'Security', text: 'OWASP Top 10 and dependencies.' },
    ],
  },
  panel: {
    label: 'Quality panel',
    title: 'Quality is part of the handoff, too.',
    intro: 'In the platforms I deliver, I can include a module for admins: a score for each area and concrete recommendations to improve it.',
    demo: 'Demo with sample data',
    tablist: 'Quality panel areas',
    scoreOf: 'out of 100',
    recommendationsTitle: 'Recommendations',
    legendTitle: 'How to read the score',
    legend: [
      { range: '90–100', label: 'Good', tone: 'good' },
      { range: '50–89', label: 'Needs work', tone: 'average' },
      { range: '0–49', label: 'Critical', tone: 'poor' },
    ],
    categories: [
      { id: 'performance', label: 'Performance', score: 78, summary: 'Loads fine, but images are heavier than they need to be.', items: ['Convert PNG images to WebP or AVIF', 'Lazy-load offscreen images', 'Reduce the JavaScript loaded on the first page'] },
      { id: 'accessibility', label: 'Accessibility', score: 96, summary: 'Very good. Only minor details left.', items: ['Add alt text to 2 decorative images', 'Increase contrast on one secondary text'] },
      { id: 'practices', label: 'Best practices', score: 100, summary: 'Everything in order.', items: ['No pending actions'] },
      { id: 'seo', label: 'SEO', score: 84, summary: 'Well indexed, but missing sharing metadata.', items: ['Add an Open Graph image for social sharing', 'Write a unique description for each page', 'Generate a sitemap.xml'] },
      { id: 'security', label: 'Security', score: 88, summary: 'No serious risks; headers should be hardened.', items: ['Set up a Content-Security-Policy', 'Update 1 dependency with a security advisory'] },
    ],
  },
  stack: {
    label: 'Stack',
    title: 'Tools chosen for the problem.',
    choiceTitle: 'When I use what',
    choices: [
      { tech: 'React + Vite', when: 'My base for interactive apps, code prototypes and experience-led sites.' },
      { tech: 'Next.js', when: 'Critical SEO with changing content, or server and auth in the same project.' },
      { tech: 'Astro + Shopify Headless', when: 'Editorial e-commerce with visual freedom and simple management.' },
      { tech: 'WordPress', when: 'The client needs to edit content and products on their own.' },
    ],
    layersTitle: 'Stack by layer',
    layers: [
      { title: 'Design', items: ['Figma', 'Figma Make', 'Figma plugins', 'Figma MCP', 'Miro', 'Adobe Creative Cloud', 'Photoshop', 'Canva'] },
      { title: 'Frontend', items: ['React', 'Vite', 'Next.js', 'Astro', 'JavaScript', 'HTML & CSS', 'Bootstrap', 'Framer Motion'] },
      { title: 'Commerce & CMS', items: ['Shopify Headless', 'WordPress'] },
      { title: 'Data & backend', items: ['Supabase', 'Firebase'] },
      { title: 'Hosting & infrastructure', items: ['Netlify', 'Cloudflare', 'Hostinger', 'Firebase Hosting', 'GitHub'] },
      { title: 'AI', items: ['Claude', 'Claude Code', 'Codex', 'ChatGPT'] },
      { title: 'Video', items: ['Higgsfield', 'Adobe Premiere & After Effects'] },
    ],
  },
  ai: {
    label: 'AI in my workflow',
    title: 'AI speeds things up. The judgment is still mine.',
    principles: [
      { title: 'Context before prompts', text: 'Every project starts with clear goals, identity and constraints.' },
      { title: 'Specialized skills', text: 'Design, accessibility, SEO and security criteria, not guesswork.' },
      { title: 'Review and testing', text: 'Lint, tests, build and visual review before shipping.' },
    ],
    skillsTitle: 'Skills I use',
    skills: [
      { name: 'Impeccable', text: 'Interface critique and polish.' },
      { name: 'Frontend Design', text: 'Intentional visual direction.' },
      { name: 'Emil Kowalski', text: 'Microinteractions and motion.' },
      { name: 'Claude SEO', text: 'Technical SEO audits.' },
      { name: 'AccessLint', text: 'WCAG accessibility review.' },
      { name: 'OWASP Security', text: 'Security with the OWASP Top 10.' },
      { name: 'Lyra', text: 'Prompt optimization.' },
      { name: 'Humanizer', text: 'Natural copy, no AI tone.' },
    ],
    promptTitle: 'How I structure a prompt',
    promptParts: [
      { key: 'Role', value: 'Senior UX/UI Designer and Frontend Developer.' },
      { key: 'Context', value: 'Portfolio in React + Vite; #2457FF blue for interaction only.' },
      { key: 'Task', value: 'Adjust the carousel to 3 projects.' },
      { key: 'Constraints', value: 'Don’t change dimensions or keyboard navigation.' },
      { key: 'Acceptance criteria', value: 'Infinite loop; lint and build with no errors.' },
    ],
  },
  cta: {
    title: 'Shall we talk about your next product?',
    projects: 'View projects',
    contact: 'Contact me',
  },
}

const howIWorkContent = { es, en, shared }

export default howIWorkContent
