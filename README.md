# Common core

A React component library built on the Arcade Midnight and Daylight design system. The documentation includes setup instructions and usage guides for Button, TextField, Dialog, and Table. The linked gallery includes all 51 components, searchable examples, theme switching, and foundation studies.

## Run locally

Requires Node.js 22.13 or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite for the documentation. Choose **Gallery** to browse the full interactive catalog.

## Verify and build

```sh
npm run typecheck
npm run lint
npm test
```

`npm test` builds the static documentation and gallery into `dist/`, builds the React package into `dist-library/`, and runs documentation, package, markup, and DOM interaction tests.

- `npm run build`: build both outputs.
- `npm run build:docs`: build the documentation and gallery with direct links to the usage pages.
- `npm run build:library`: build the library, CSS, and TypeScript declarations.
- `npm run start`: preview the built documentation and gallery locally.
- `npm pack ./dist-library`: create an installable local package archive without publishing.

## Repository map

| Path | Role |
| --- | --- |
| `site/docs/` | Documentation routes, usage guides, and example source. |
| `site/main.tsx` | Browser entry point for the documentation and gallery. |
| `site/gallery/` | Interactive component gallery and foundation studies. |
| `site/prerender.tsx` | Build-time HTML rendering entry point. |
| `design-system/` | React components, component catalog, shared styles, and foundation tokens. |
| `scripts/` | HTML generation for the docs and manifest generation for the React package. |
| `tests/` | Static site, package consumer, rendered markup, and interaction checks. |

## Library

Read [component usage and API reference](design-system/COMPONENTS.md), [foundation documentation](design-system/README.md), and [approved design direction](DESIGN-DIRECTION.md).

`design-system/catalog.ts` defines the v1 inventory. Every entry maps to an exported component and a live gallery specimen. Components are grouped into actions, forms, navigation, disclosure/overlays, feedback, data display, and layout/type. Import from `design-system/components` in this project or use the built `@common-core/react` package elsewhere.

The library implements reusable UI behavior. Applications own routing, business validation, persistence, and network operations. Review the gallery in your supported browsers before adopting it; automated DOM checks are not a complete accessibility certification.
