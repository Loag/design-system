# Arcade design-system base

The base is complete and approved as of September 21, 2026. See [Design direction](../DESIGN-DIRECTION.md#base-complete--september-21-2026) for the exact approved baseline. Alternate workbench settings remain comparison options.

`colors.ts` is the source of truth for the approved Midnight and Daylight colors. It has no React, framework, or hosting dependencies. The two themes have identical roles; choosing a theme changes the values, not the component's meaning.

## Using a theme

```ts
import { themes, themeToCssVariables } from "./colors";

const variables = themeToCssVariables(themes.midnight);
// React: <div style={variables}>...</div>
// Plain DOM: apply each --color-* property with element.style.setProperty().
// Apply the returned colorScheme through element.style.colorScheme.
```

Variables inherit through the subtree. A Daylight wrapper can override a Midnight document. The preview starts with Midnight and switches its workbench subtree; the two theme definitions drive both styles and swatch labels.

```css
.example-action {
  color: var(--color-action);
  background: color-mix(in srgb, var(--color-action) 12%, transparent);
}
.example-action:hover {
  background: color-mix(in srgb, var(--color-action) 20%, transparent);
}
```

## Roles

| Role          | CSS variable             | Use                                                                           |
| ------------- | ------------------------ | ----------------------------------------------------------------------------- |
| canvas        | `--color-canvas`         | Page background                                                               |
| surface       | `--color-surface`        | Content surfaces and input backgrounds                                        |
| text          | `--color-text`           | Primary text                                                                  |
| textMuted     | `--color-text-muted`     | Supporting text and metadata                                                  |
| border        | `--color-border`         | Structural dividers                                                           |
| borderInput   | `--color-border-input`   | Editable control outlines                                                     |
| surfaceSubtle | `--color-surface-subtle` | Neutral secondary and disabled backgrounds                                    |
| action        | `--color-action`         | Primary actions                                                               |
| focus         | `--color-focus`          | Focus rings and active input borders                                          |
| onAction      | `--color-on-action`      | Foreground for solid action fills; reserved, not the tinted button foreground |
| selection     | `--color-selection`      | Selected options and identity accents                                         |
| link          | `--color-link`           | Links and secondary actions, including Add another                            |
| highlight     | `--color-highlight`      | Non-status introductory emphasis                                              |
| detail        | `--color-detail`         | Small non-status details                                                      |
| success       | `--color-success`        | Confirmation and enabled switch state                                         |
| warning       | `--color-warning`        | Conditions needing attention                                                  |
| error         | `--color-error`          | Errors and validation feedback                                                |

`focus` currently matches `action` but is separate so future changes can preserve intent. Highlight and warning are separate roles even when their colors appear similar. Status feedback must retain text or another non-color indicator.

The fixed `--color-swatch-outline` is a decorative translucent outline for the color specimen only. It is not an application border role.

## Approved treatments

- Accent fills: 12% color over the underlying surface; hover fills: 20%.
- Primary action and link underlines: 45% color.
- Selected theme button: 12% focus color mixed with the surface.
- Enabled switch: 18% success fill with a 50% success outline.
- Navigation hover: 8% link color.
- Disabled button opacity: 65%.

These preserve the existing example. Translucent colors depend on their background; moving a treatment to another surface requires checking contrast. This extraction is not a complete accessibility audit.

## Scope

`interaction.ts` contains the approved 140ms timing, 20px icon default, 2px stroke, and focus geometry, alongside alternate timing (0 / 220ms) and icon size (16 / 24px) options. The workbench adds static state previews plus working loading, email-validation, reveal, and icon-action demos. Pressed buttons use 28% tinted backgrounds. Reduced motion, either chosen in the workbench or requested by the OS, disables transitions and reveal animations. Loading is a 900ms local simulation, not a motion token or server operation. Timers are cleaned up when the study unmounts.

The foundation icon examples remain CSS geometry studies. The reusable Icon component and its eleven symbols are documented in the component reference. Icon-only buttons have accessible names and 44px targets. The review table collects the active settings. The default foundations and demonstrated states are approved; the reusable component library is documented separately, and a complete accessibility audit remains outside this base approval.

`shape.ts` defines the approved Current (5px controls / 7px panels) corner set, plus Crisp (3px / 4px) and Soft (8px / 12px) comparison options. Independent controls compare 1px and 2px control outlines and flat versus subtly raised panels. Defaults preserve the existing treatment. Elevation only affects the form panel; circular avatars/status icons and keyboard focus outlines keep their established appearance. Current corners, 1px borders, and flat panels are the approved baseline.

`spacing.ts` defines the approved 4, 8, 12, 16, 24, 32, 48px scale and Comfortable density, plus a Compact comparison preset. Comfortable uses 44px minimum controls, 8px label gaps, 24px field gaps, 32px group gaps, and 24px panel padding. Compact uses 36px controls, 4px label gaps, 16px field gaps, 24px group gaps, and 16px panel padding. Control heights are sizing decisions, not extra spacing steps. Components can grow to fit text; coarse-pointer controls retain at least 44px targets. The workbench exposes both presets for review without changing typography or theme. Outer page layout and decorative dimensions remain provisional and are not all normalized to this scale.

Additional local font candidates include Avenir Next, Helvetica Neue, Gill Sans, Arial, Tahoma, Georgia, Charter, and Menlo. They are exploratory options, not new approved defaults. Missing fonts resolve to the fallbacks described in the workbench, so some choices may look alike on a device without those fonts.

`typography.ts` contains the approved current Trebuchet stack and Current scale, alongside comparison candidates. The local workbench compares the current Trebuchet stack, the operating-system UI stack, and Verdana with local fallbacks. No web fonts are downloaded. Font availability and real weight support differ by device; a 500 weight may render like 400 when an installed font lacks a medium face. Current is the approved scale with 500 heading weight; Roomier and other heading weights remain comparison options, with editable reading samples. Reset restores the existing type settings without changing theme or form edits.

The current default colors, typography, spacing, border widths, corner sizes, motion timing, icon treatment, and interaction states are approved. Workbench comparison options do not change that baseline. This is a local source module, not a published package.

## Component library

The complete v1 inventory includes 51 reusable React components, a live gallery, a standalone ESM package with TypeScript declarations, and namespaced CSS. See [component usage and API reference](COMPONENTS.md) for every component, installation, accessibility behavior, and validation commands.

The catalog in `catalog.ts` is the source of truth for this release's component scope. Every catalog entry is exported and represented in the gallery. The component library has no application, hosting, or CSS-framework dependency. Alternative workbench settings remain comparison options; components use the approved base.
