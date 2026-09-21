# Design direction

Shared visual foundations and UI components across applications. Application workflows and UX patterns are outside this project's scope.

## Approved foundation — September 18, 2026

The user approved Arcade / midnight and Arcade / daylight as the locked-in theme pair. Midnight is the default dark theme; Daylight is its light counterpart. All other palette options have been removed at the user's request. Use this pair for future component work and revisit the color direction only when asked.

- Precise, functional, effortless; avoid brutalism and a luxurious presentation.
- Preserve readable text, outlined inputs, and restrained 12% tinted accent fills (20% on hover where currently used).
- Keep the dark/light switch and consistent blue, violet, jade, bronze, and moss roles across both themes.
- The approved visual direction does not imply that the full component library, token architecture, or accessibility audit is complete.

## Approved palettes

The implementation source of truth is `design-system/colors.ts`. Both themes share named color roles and CSS variables, consumed by the preview. Usage and treatment rules are documented in `design-system/README.md`. Typography, spacing, shape, and motion remain provisional.

Midnight: canvas `#10121c`, surface `#191d2b`, ink `#e2e8ff`, secondary text `#aeb9d7`, line `#333c55`, input border `#72809f`, subtle `#252c40`. Accents: `#889ce7`, `#bb8cdf`, `#4bb9a6`, `#d48f65`, `#a8bb62`.

Daylight: canvas `#f1f3f9`, surface `#ffffff`, ink `#242b43`, secondary text `#59647e`, line `#d4daea`, input border `#7c88a3`, subtle `#e4e8f3`. Accents: `#3f55a4`, `#744196`, `#146357`, `#8d4925`, `#4e6019`.

## Reference

[Tokyo Night](https://github.com/tokyo-night/tokyo-night-vscode-theme) is the user's favorite theme and informed the use of cool dark backgrounds with multiple color roles.

## Workflow

The foundation review pass is complete: interaction-state samples, local loading and validation demos, selectable motion timing, reduced-motion handling, icon sizing/alignment, and a consolidated review table are available. Only colors are approved. All other foundations remain provisional until the user evaluates them together. Do not infer approval from the request to complete the studies.

Shape and depth are under review: Current, Crisp, and Soft corner treatments; 1px versus 2px control borders; flat versus subtly raised panels. Default to Current, 1px, and flat. These remain provisional pending user review.

Spacing and sizing are under review: a 4–48px shared scale with Comfortable and Compact density presets. Comfortable is the initial default; neither preset is approved yet. Density controls padding, gaps, and minimum control sizes independently of font and theme choices.

Typography is currently under review through local font, size, and heading-weight controls. The original Trebuchet stack remains the default; no font or scale is approved yet. Colors remain locked. Review character distinction, reading rhythm, and control labels in both themes before choosing typography.

Iterate in the local preview. The user handles Git.
