# Portafolio de Federico Vélez

## Project Context
- This is Federico Vélez's UX/UI and interactive design portfolio.
- Preserve its dark/lime identity, Hero particles, overlapping project cards, keyboard navigation and responsive layouts.
- Distinguish conceptual project work and planned validation from measured results. The SH PDF is the source of its web summary.

## Stack
- Use Vite + React with JavaScript/JSX.
- Use Bootstrap 5 and `react-bootstrap` for layout and responsive UI. Do not introduce Tailwind, TypeScript, npm, or yarn.
- `src/main.jsx` loads Bootstrap's CSS globally. Reuse the existing dependencies before adding new ones.

## React And CSS Conventions
- Keep each component in `src/components/` with its own matching stylesheet, such as `Header.jsx` and `Header.css`.
- Import a component stylesheet from its component file. Keep global rules in `src/index.css` only when they truly apply to the whole app.
- Prefer `Container`, `Row`, `Col`, and responsive React-Bootstrap components such as `Navbar.Toggle` over hand-written media-query layouts.
- Keep components small and focused. Preserve accessible labels, semantic HTML, meaningful image alt text, and keyboard-friendly controls.
- The developer is learning React: before introducing JSX patterns, props, state, hooks, or other new concepts, explain them briefly in simple Spanish with a concrete example.
- When adding a section, provide the complete JSX component and its CSS separately, ready to paste, and explain only concepts that are new in that change.

## Commands
Run these from the project directory in PowerShell:

```powershell
Set-Location "C:\Users\fedev\OneDrive\Documentos\portafolio-fede"
pnpm install
pnpm dev
pnpm lint
pnpm test
pnpm build
```

Do not replace `pnpm` with another package manager. Use `pnpm lint`, `pnpm test` and `pnpm build`, followed by desktop and mobile verification.

## Documentation
- See [README.md](README.md) for project structure, resources and validation commands.
