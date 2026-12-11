# design-system

A React 19 component library with 51 components, TypeScript declarations, and two built-in themes, Midnight and Daylight. The documentation site includes usage guides and a searchable component gallery.

## Use in a React app

The ESM package is `@loag/design-system`. After the first release, add this scope mapping to your React app's `.npmrc`.

```ini
@loag:registry=https://npm.pkg.github.com
```

Authenticate to GitHub Packages with a personal access token (classic) that has `read:packages` and access to the package, then run `npm install @loag/design-system`. See [GitHub's npm registry guide](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry).

To try the library before release, build and pack it from this repository.

```sh
npm ci
npm run build:library
npm pack ./dist-library
```

Install the generated archive in your React app. With either installation method, import `@loag/design-system/styles.css` once and wrap the UI in `DesignSystemProvider`. See the [component usage and API reference](design-system/COMPONENTS.md) for an example.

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

Dependabot PRs targeting `master` are squash-merged after CI passes for the current PR head and base. Automatic merges cover stable patch and minor npm upgrades confined to the two package files. Major upgrades, prereleases, and other manifest changes stay in review.

To retry an eligible PR manually, open **Actions → Merge Dependabot updates → Run workflow**, select `master`, and enter the PR number. The manual run uses the same merge checks.

## Documentation deployment

Before the first release, set **Settings → Pages → Source** to **GitHub Actions**. Each release tag deploys the verified site to the `/design-system/` project path. The deployment job reports the site URL. See [GitHub's Pages publishing setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

If the `github-pages` environment restricts deployments by ref, add a deployment tag rule for `v*`.

## Release

GitHub Actions checks pull requests, pushes to `master`, and version tags. To release, commit the version in `package.json` and `package-lock.json`, then push a matching tag such as `v0.1.0`. After verification, the workflow publishes the packed library to GitHub Packages and deploys the documentation to GitHub Pages. Once the package is published, the publish job creates a GitHub release for the tag with automatically generated notes.

See [LICENSE](LICENSE) for the Apache 2.0 license.

## Repository map

| Path | Role |
| --- | --- |
| `site/docs/` | Documentation routes, usage guides, and example source. |
| `site/main.tsx` | Browser entry point for the documentation and gallery. |
| `site/gallery/` | Interactive component gallery and foundation studies. |
| `site/prerender.tsx` | Build-time HTML rendering entry point. |
| `design-system/` | React components, component catalog, shared styles, and foundation tokens. |
| `scripts/` | Docs generation, package assembly, and Dependabot merge checks. |
| `.github/workflows/` | Verification, GitHub Packages publishing, GitHub release creation, and GitHub Pages deployment. |
| `.github/dependabot.yml` | Weekly npm dependency update checks. |
| `tests/` | Static site, package consumer, rendered markup, interaction, and Dependabot checks. |

See the [foundation documentation](design-system/README.md) and [design direction](DESIGN-DIRECTION.md) for the tokens and visual baseline.
