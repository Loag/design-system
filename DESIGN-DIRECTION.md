# Design direction

Shared visual foundations and UI components across applications. Application workflows and UX patterns are outside this project's scope.

## Approved foundation — September 18, 2026

The user approved Arcade / midnight and Arcade / daylight as the locked-in theme pair. Midnight is the default dark theme; Daylight is its light counterpart. All other palette options have been removed at the user's request. Use this pair for future component work and revisit the color direction only when asked.

- Precise, functional, effortless; avoid brutalism and a luxurious presentation.
- Preserve readable text, outlined inputs, and restrained 12% tinted accent fills (20% on hover where currently used).
- Keep the dark/light switch and consistent blue, violet, jade, bronze, and moss roles across both themes.
- The approved visual direction does not imply that the full component library, token architecture, or accessibility audit is complete.

## Approved palettes

The implementation source of truth is `design-system/colors.ts`. Both themes share named color roles and CSS variables, consumed by the preview. Usage and treatment rules are documented in `design-system/README.md`. The base foundations are approved as recorded below.

Midnight: canvas `#10121c`, surface `#191d2b`, ink `#e2e8ff`, secondary text `#aeb9d7`, line `#333c55`, input border `#72809f`, subtle `#252c40`. Accents: `#889ce7`, `#bb8cdf`, `#4bb9a6`, `#d48f65`, `#a8bb62`.

Daylight: canvas `#f1f3f9`, surface `#ffffff`, ink `#242b43`, secondary text `#59647e`, line `#d4daea`, input border `#7c88a3`, subtle `#e4e8f3`. Accents: `#3f55a4`, `#744196`, `#146357`, `#8d4925`, `#4e6019`.

## Reference

[Tokyo Night](https://github.com/tokyo-night/tokyo-night-vscode-theme) is the user's favorite theme and informed the use of cool dark backgrounds with multiple color roles.

## Base complete — September 21, 2026

The user approved the remaining foundations and declared the design-system base complete. This approval locks the current defaults and demonstrated interaction treatments:

| Foundation         | Approved baseline                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------ |
| Colors             | Arcade Midnight (default) and Daylight                                                                       |
| Typography         | Trebuchet MS / Segoe UI / sans-serif; Current scale; 500 heading weight                                      |
| Type scale         | Heading 28/34px, body 16/26px, label 13/20px, button 14px                                                    |
| Spacing            | 4, 8, 12, 16, 24, 32, 48px scale; Comfortable density                                                        |
| Sizing             | 44px minimum controls; 8px label, 24px field, 32px group gaps; 24px panel padding                            |
| Shape              | Current: 5px controls, 7px panels, 4px small corners; 1px borders; flat panels                               |
| Motion             | Quick: 140ms; user and system reduced-motion preferences disable animation and transitions                   |
| Icons              | 20px default, 2px stroke; 44px icon-button targets                                                           |
| Interaction states | Existing hover, pressed, focus, disabled, loading, and validation treatments; 2px focus ring with 4px offset |

Alternate workbench settings remain comparison options, not replacement approved defaults. The loading demo remains a local 900ms simulation.

Base approval is separate from component-library implementation and a complete accessibility audit. The v1 library implementation is tracked in `design-system/catalog.ts` and documented in `design-system/COMPONENTS.md`. It uses the approved baseline.

## Workflow

Use the approved baseline for future component work. Revisit foundation choices only when requested. The workbench retains comparison controls; temporary selections reset on reload.

Iterate in the local preview. The user handles Git.

## Component library — September 21, 2026

The implementation scope covers all 51 components in `design-system/catalog.ts`: actions, forms, navigation, disclosures and overlays, feedback, data display, and layout/type. Every component has a live gallery example. A standalone React package and declarations are built locally. The user will review after implementation; this does not imply approval of new component designs.

At the user’s request, the unused Cloudflare/Sites and database starter infrastructure has been removed. The preview uses plain React/Vite and the component package has only React as a peer dependency.
