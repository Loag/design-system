# design-system

A React 19 component library with 51 components, TypeScript declarations, and two built-in themes, Midnight and Daylight. The documentation site includes usage guides and a searchable component gallery.

## Use in a React app

The ESM package is `@loag/design-system`. Build and pack it locally to try it before it is published to GitHub Packages.

```sh
npm ci
npm run build:library
npm pack ./dist-library
```

Install the generated archive in your React app. Import `@loag/design-system/styles.css` once and wrap the UI in `DesignSystemProvider`. See the [component usage and API reference](design-system/COMPONENTS.md) for an example.

## Develop locally

Requires Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Choose **Gallery** to browse the components and foundation studies.

## Verify and build

```sh
npm run typecheck
npm run lint
npm test
```

`npm test` builds both outputs and checks the static docs, package installation, rendered markup, and interactions.

- `npm run build:docs` generates the static site in `dist/`.
- `npm run build:library` generates the package in `dist-library/`.
- `npm run start` previews the static build locally.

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

See the [foundation documentation](design-system/README.md) and [design direction](DESIGN-DIRECTION.md) for the tokens and visual baseline.
