# Design direction

Shared visual foundations and UI components across applications. Application workflows and UX patterns are outside this project's scope.

## Approved foundation — September 18, 2026

Arcade Midnight and Daylight are the supported themes. Midnight is the default dark theme, and Daylight is its light counterpart. Use this pair for component work.

- Favor precise, functional controls and restrained styling.
- Preserve readable text, outlined inputs, and restrained 12% tinted accent fills (20% on hover where currently used).
- Keep the dark/light switch and consistent blue, violet, jade, bronze, and moss roles across both themes.
- Validate component behavior and accessibility as part of component development.

## Approved palettes

The implementation source of truth is `design-system/colors.ts`. Both themes share named color roles and CSS variables, consumed by the preview. Usage and treatment rules are documented in `design-system/README.md`. The base foundations are approved as recorded below.

Midnight: canvas `#10121c`, surface `#191d2b`, ink `#e2e8ff`, secondary text `#aeb9d7`, line `#333c55`, input border `#72809f`, subtle `#252c40`. Accents: `#889ce7`, `#bb8cdf`, `#4bb9a6`, `#d48f65`, `#a8bb62`.

Daylight: canvas `#f1f3f9`, surface `#ffffff`, ink `#242b43`, secondary text `#59647e`, line `#d4daea`, input border `#7c88a3`, subtle `#e4e8f3`. Accents: `#3f55a4`, `#744196`, `#146357`, `#8d4925`, `#4e6019`.

## Reference

[Tokyo Night](https://github.com/tokyo-night/tokyo-night-vscode-theme) informed the use of cool dark backgrounds with multiple color roles.

## Base complete — September 21, 2026

The foundation baseline defines the default values and interaction treatments.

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

Use the workbench to compare alternate settings. The loading demo runs a local 900ms simulation.

The v1 library follows this baseline. See `design-system/catalog.ts` for the component inventory and `design-system/COMPONENTS.md` for component behavior and accessibility notes.

## Workflow

Use the baseline for new component work. Workbench selections reset on reload.

Use the local gallery to review component and foundation changes.

## Component library — September 21, 2026

The gallery covers all 51 components in `design-system/catalog.ts`, including actions, forms, navigation, disclosures and overlays, feedback, data display, layout, and typography. The library build produces a standalone React package with TypeScript declarations.

The documentation site uses React and Vite. The component package declares React as its sole peer dependency.
