# Common core React library

The complete v1 library contains 51 components. It uses the approved Arcade Midnight and Daylight foundation. React 19 is the only peer dependency; no hosting, router, database, icon-library, or CSS framework dependency is required by the built package.

## Installation and imports

The package uses ESM and requires React 19. Import the stylesheet once from your app's entry point or root layout.

Run `npm run build` in the repository to build the gallery and `dist-library/`. Run `npm pack ./dist-library` to produce an installable local archive (nothing is published). Install that archive in a React application, then:

```tsx
import {
  DesignSystemProvider,
  Button,
  TextField,
  Stack,
} from "@common-core/react";
import "@common-core/react/styles.css";

function Profile() {
  return (
    <DesignSystemProvider theme="midnight">
      <form onSubmit={handleSubmit}>
        <Stack>
          <TextField label="Email" name="email" type="email" required />
          <Button type="submit">Save details</Button>
        </Stack>
      </form>
    </DesignSystemProvider>
  );
}
```

For source usage inside this repository, import from `design-system/components` and import `design-system/components/styles.css` once. Token modules remain available from `design-system/colors`, `spacing`, `shape`, `typography`, and `interaction`. The built package also exports the tokens and component catalog.

In a Next.js App Router app, import the stylesheet from the root layout. Define callbacks such as `onClick` and `onValueChange` in a client component. The package entry point, including its token exports, is a client boundary.

## Common behavior

Use `DesignSystemProvider` around components. It supplies the approved theme, Comfortable spacing, Current geometry, and Trebuchet stack. Its `theme` is `midnight` by default or `daylight`; nested providers can switch theme independently. `reducedMotion` disables animation and transitions. The operating system's reduced-motion preference always wins. Styles are namespaced with `ds-`; consumers should avoid broad rules that override controls. The CSS does not depend on the gallery stylesheet or Tailwind.

Native controls accept their native props and React 19 refs. Custom controls expose explicit controlled state; the application owns persistence, validation rules, network work, and navigation. Forms can submit text, select, checkbox, radio, number, date, file, search, and slider inputs with `name`; Switch and Combobox support a hidden named value. An unchecked switch submits no value. `Button` defaults to `type="button"`; opt into form submission explicitly.

All exports have TypeScript declarations. Lists require unique keys/IDs, and selection values must correspond to supplied options. Supply a visible label or the explicitly required accessible name. Native fields retain browser validation, keyboard behavior, autofill, and mobile input affordances.

## Actions

| Component  | API and behavior                                                                                                                                                                                                                      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button     | `variant`: primary, secondary, neutral, danger, text. `disabled`, `loading`, `loadingLabel`. Loading blocks clicks, exposes busy/disabled state, and preserves keyboard focus. The application must announce asynchronous completion. |
| IconButton | Required `label` and `icon`; other Button props. 44px target.                                                                                                                                                                         |
| Icon       | `name`: plus, close, search, check, chevron-down, chevron-left, chevron-right, info, warning, menu, more. `size`: 16, 20 (default), 24. Decorative; name the containing action.                                                       |
| Link       | Native anchor props. New-tab links add noopener/noreferrer.                                                                                                                                                                           |

## Forms

`TextField`, `Textarea`, `Select`, and the specialized native fields require `label` and accept `description` and `error`. Generated IDs connect help and error text. An error marks the control invalid; it does not invent application validation rules. Existing `aria-describedby` references are retained.

| Component   | API and behavior                                                                                                                                                                                                                                                           |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TextField   | Native input props including type, name, required, pattern, readOnly, disabled, ref.                                                                                                                                                                                       |
| Textarea    | Native textarea props; four rows by default, vertically resizable.                                                                                                                                                                                                         |
| Select      | `options: { value, label, disabled? }[]`, optional placeholder, native select props including multiple.                                                                                                                                                                    |
| Checkbox    | Visible `label`, native input props; controlled or uncontrolled. `indeterminate` sets native mixed state.                                                                                                                                                                  |
| RadioGroup  | `label`, `options`, optional name, value/defaultValue, onValueChange, required. Native radios provide arrow-key behavior; disabled fieldsets disable the whole group.                                                                                                      |
| Switch      | `label`, `checked`, `onCheckedChange`, optional name/value. Space/Enter toggle the native button. Disabled controls do not submit values.                                                                                                                                  |
| Slider      | `label`, numeric value/onValueChange, min/max/step, optional formatValue. Uses native range keyboard controls.                                                                                                                                                             |
| NumberField | TextField props with type fixed to number.                                                                                                                                                                                                                                 |
| DateField   | TextField props with type fixed to date. Uses the browser's date UI and ISO date values.                                                                                                                                                                                   |
| FileUpload  | Native file input with accept, multiple, onChange. File transport and progress are application responsibilities.                                                                                                                                                           |
| SearchField | `value`, `onValueChange`, field props. Clear restores input focus.                                                                                                                                                                                                         |
| Combobox    | `label`, options, value/onValueChange, optional name, placeholder, required, disabled, description/error. Case-insensitive filtering; Down/Up navigate enabled results, Enter commits, Escape cancels, Tab/blur restore the committed label. Empty input clears selection. |

## Navigation and disclosure

| Component        | API and behavior                                                                                                                                                                                                |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tabs             | `label`, items `{ value, label, content, disabled? }[]`, value/onValueChange, orientation. Automatic activation on arrows; Home/End jump to enabled ends. Panels remain mounted and inactive panels are hidden. |
| SegmentedControl | `label`, options, value/onValueChange, optional name/disabled. Native radio navigation.                                                                                                                         |
| Breadcrumbs      | `items: { label, href? }[]`, optional label. Final item has aria-current page.                                                                                                                                  |
| Pagination       | page, totalPages, onPageChange, optional label/disabled. Previous/next are bounded; long ranges use ellipses.                                                                                                   |
| Navigation       | label and items `{ label, href, current? }[]`. Native links with current-page indication.                                                                                                                       |
| Accordion        | label, items `{ id, title, content, disabled? }[]`, value array/onValueChange, optional multiple and headingLevel. Enter/Space toggle; arrows and Home/End move between enabled headings.                       |
| Collapsible      | title, open/onOpenChange, disabled, children. Linked expanded button and hidden region.                                                                                                                         |
| Disclosure       | Native details props and summary; can be uncontrolled with native behavior.                                                                                                                                     |

## Overlays

| Component    | API and behavior                                                                                                                                                                                                                                                                                                                                         |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dialog       | open/onOpenChange, title, optional description/footer, children, closeLabel, initialFocusRef, closeOnOutsideClick. Uses native modal dialog for top-layer rendering and focus containment. Opens focused on the title unless an initial focus ref is supplied; Escape closes and focus returns to the opener. Outside click dismissal is off by default. |
| Drawer       | Same Dialog API and behavior, rendered as a side sheet.                                                                                                                                                                                                                                                                                                  |
| Popover      | label, title, open/onOpenChange, children. Focus enters the nonmodal panel; Escape and close restore trigger focus. Pointer outside or focus leaving dismisses.                                                                                                                                                                                          |
| Tooltip      | content and **noninteractive** children. A keyboard-focusable hint anchor shows content on hover/focus; Escape dismisses. Do not put actions inside tooltips or nest a button/link as the anchor.                                                                                                                                                        |
| DropdownMenu | label, items `{ id, label, onSelect, disabled?, destructive? }[]`, disabled. Arrow keys, Home/End, text typeahead, Enter/Space activation, Escape, Tab and outside dismissal. Selection/Escape restore trigger focus.                                                                                                                                    |

Dialogs require browsers with `HTMLDialogElement.showModal`. Menus, popovers, and tooltips are anchored inline; place them outside overflow-clipped containers and leave room for their panels. Do not use a menu for ordinary link navigation. The library does not attach global Escape handlers that could dismiss unrelated overlays.

## Feedback

| Component     | API and behavior                                                                                                                                                                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Alert         | title, children, tone, optional onDismiss/dismissLabel. Default status role is polite; use role alert for urgent asynchronous errors. Tone: neutral, info, success, warning, error.                                                                                      |
| Badge         | children and tone. Include meaningful text so color is supplemental.                                                                                                                                                                                                     |
| Spinner       | label; announced status with decorative spinner. Motion stops with reduced motion.                                                                                                                                                                                       |
| Progress      | label, optional value/max. Omit value for indeterminate progress; values are clamped.                                                                                                                                                                                    |
| Skeleton      | width/height and native span props. Decorative, static, hidden from assistive technology. Label the loading region separately.                                                                                                                                           |
| EmptyState    | title, description, icon, action.                                                                                                                                                                                                                                        |
| ToastProvider | Wrap the application; call `useToast().notify({ title, description?, tone?, duration? })`. Returns an ID for dismiss(id). Default 6000ms; duration 0 persists. Hover and focus pause the remaining time; each toast can be dismissed. Mount inside DesignSystemProvider. |

## Data display

| Component       | API and behavior                                                                                                                                                                                                                                                                                          |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Avatar          | name, optional src, size small/medium/large. Initials fallback for missing or failed images; accessible name retained.                                                                                                                                                                                    |
| DescriptionList | items `{ term, description }[]`; native dl/dt/dd.                                                                                                                                                                                                                                                         |
| List            | label and items `{ id, primary, secondary?, leading?, trailing? }[]`.                                                                                                                                                                                                                                     |
| Table           | caption, rows, columns `{ key, header, cell, sortValue?, align? }[]`, rowKey, emptyMessage. Optional controlled sort/onSortChange. Numeric or locale string sorting; aria-sort marks the active column. Focusable overflow region and native table semantics. No pagination or data fetching is implicit. |
| Tag             | children, optional onRemove/removeLabel/disabled. Give each removal action a specific label.                                                                                                                                                                                                              |

## Layout and typography

| Component            | API and behavior                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| DesignSystemProvider | theme/reducedMotion and native div props.                                                        |
| Heading              | level 1–6 and native heading props. Semantic heading level is independent of document placement. |
| Text                 | size body/small, muted, native paragraph props.                                                  |
| VisuallyHidden       | Native span props, visually hidden while available to assistive technology.                      |
| Stack                | Vertical div layout with gap from 4, 8, 12, 16, 24, 32, 48px. Default 24.                        |
| Inline               | Wrapping row with the same gap choices; default 12.                                              |
| Grid                 | Responsive div grid, gap default 24, minWidth default 240px; collapses within narrow containers. |
| Container            | Centered div, 1200px max width, 24px gutters.                                                    |
| Separator            | Native hr props.                                                                                 |
| Card                 | Native section props, title, description, footer, children. Flat 7px panel with 24px padding.    |

## Review and validation

`npm run dev` opens the local gallery, with a specimen for every catalog component. Theme switching, component search, and reduced motion controls apply to the gallery. Foundation comparison studies remain available separately. These do not replace approved component defaults.

`npm test` builds both outputs and runs server-markup, public-package, and DOM interaction tests. `npm run typecheck` verifies the complete project. `npm run lint` checks source quality. DOM tests exercise keyboard handlers, controlled updates, validation relationships, dismissal, and timer cleanup; they do not replace manual browser, screen-reader, or full accessibility certification.
