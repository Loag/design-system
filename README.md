# Common core

A complete React component library built on the approved Arcade Midnight and Daylight design-system base. The local gallery includes all 51 components, searchable examples, theme switching, and the retained foundation studies.

## Run locally

Requires Node.js 22.13 or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The gallery and library use React and plain Vite. No Cloudflare account, worker, database, or hosting dependency is needed.

## Verify and build

```sh
npm run typecheck
npm run lint
npm test
```

`npm test` builds the static gallery into `dist/`, builds the standalone React package into `dist-library/`, and runs public API, markup, catalog coverage, and DOM interaction tests.

- `npm run build`: build both outputs.
- `npm run build:library`: build the library, CSS, and TypeScript declarations.
- `npm run start`: serve the built gallery locally.
- `npm pack ./dist-library`: create an installable local package archive without publishing.

## Library

Read [component usage and API reference](design-system/COMPONENTS.md), [foundation documentation](design-system/README.md), and [approved design direction](DESIGN-DIRECTION.md).

`design-system/catalog.ts` defines the v1 inventory. Every entry maps to an exported component and a live gallery specimen. Components are grouped into actions, forms, navigation, disclosure/overlays, feedback, data display, and layout/type. Import from `design-system/components` in this project or use the built `@common-core/react` package elsewhere.

The library implements reusable UI behavior. Applications own routing, business validation, persistence, and network operations. Review the gallery in your supported browsers before adopting it; automated DOM checks are not a complete accessibility certification.
