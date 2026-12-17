# Fishtail Roofing & Construction — Official Website

React 19 + TypeScript + Vite application. The project includes the requested animation, UI, and component-discovery toolkits.

## Run locally

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run build
npm run lint
```

## Installed toolkits

### Animation and scrolling

- **GSAP** (`gsap`, `@gsap/react`) — imperative animation and React's `useGSAP` hook.
- **React Motion** (`react-motion`) — the original package. Its latest release only declares React 16 peer support; `.npmrc` permits installation alongside React 19. It is legacy and may need replacement if it proves incompatible in use.
- **Framer Motion** (`framer-motion`) and **Motion for React** (`motion`) — both packages are included as requested. They expose closely related APIs; prefer one in a given feature to avoid duplicate animation code.
- **Lenis** (`lenis`) — smooth scrolling is initialized application-wide in `src/providers/SmoothScrollProvider.tsx`.

### UI systems and component tools

- **MUI** (`@mui/material`, `@mui/icons-material`) — Emotion, a shared theme, and `CssBaseline` are configured in `src/providers/AppProviders.tsx`.
- **HeroUI** (`@heroui/react`) — Tailwind CSS 4's Vite plugin and HeroUI's stylesheet are enabled in `vite.config.ts` and `src/index.css`.
- **Untitled UI React** — the official `untitledui` CLI is installed, along with its icon packages. The CLI adds React component source to the project; it is not a prebuilt runtime component import. Run `npm run untitledui -- --help` and follow its setup/login flow to add licensed components.
- **21st.dev** — the official `@21st-dev/cli` is installed as a development tool. Run `npm run 21st -- --help`; sign in if you need account-specific component retrieval.

## Notes

The repo initially contained only a README, so a Vite React + TypeScript app has been scaffolded as the install target. React Motion is an old package with outdated React peer metadata; the `.npmrc` setting is necessary to keep normal `npm install` working with the requested React 19 setup. Review its compatibility before adopting it in production code.
