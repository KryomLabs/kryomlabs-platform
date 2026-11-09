# KryomLabs design system

Single source of truth for the KryomLabs Platform look and feel. Implemented
in `@kryomlabs/ui` as CSS custom properties, a Tailwind v4 theme mapping,
a theme provider, reusable primitives, and layout shells.

## Philosophy

- Tokens first: components reference semantic variables, never raw hex.
- Dark by default, light on demand, both accessible.
- Small, typed, composable primitives over complex widgets.
- Keyboard and screen-reader support is part of every interactive component.

## Color tokens

Raw palette (identical in both themes):

| Token    | Value   |
| -------- | ------- |
| Obsidian | #101418 |
| Graphite | #171D23 |
| Slate    | #222B34 |
| Silver   | #E7ECEF |
| Orange   | #F28C28 |
| Teal     | #2B8490 |

Semantic colors (identical in both themes):

| Token   | Value   |
| ------- | ------- |
| Success | #27AE75 |
| Warning | #E7AA35 |
| Danger  | #D95757 |

Theme roles (`--kryom-*`, overridden per theme):

| Role           | Dark     | Light    |
| -------------- | -------- | -------- |
| app background | Obsidian | #F1F4F7  |
| surface        | Graphite | #FFFFFF  |
| raised surface | Slate    | Silver   |
| primary text   | Silver   | Obsidian |
| secondary text | #A9B3BC  | #3D4753  |
| muted text     | #7C8792  | #6B7684  |
| border         | #2C3540  | #D5DBE1  |
| strong border  | #3A4552  | #B9C2CC  |
| accent         | Orange   | Orange   |
| text on accent | Obsidian | Obsidian |

Subtle tint backgrounds derive from the accents with `color-mix`, so no
extra hex values exist. Tailwind utilities map 1:1: `bg-app`,
`bg-surface`, `text-primary`, `border-line`, `bg-accent`, and so on.

## Typography

- Interface text: Inter (variable font, self-hosted).
- Technical content: JetBrains Mono (variable font, self-hosted).
- Hierarchy uses Tailwind sizes: page titles `text-2xl font-semibold`,
  section titles `text-lg font-semibold`, body `text-sm`, secondary
  `text-sm text-secondary`, captions `text-xs text-muted`.
- Code and data use `font-mono`.

## Spacing

4px base scale (Tailwind default): gaps `gap-2`/`gap-3`/`gap-4`, component
padding `px-4 py-2` (md), card padding `p-6`, page padding `p-6 md:p-8`,
section spacing `mt-4`/`mt-6`, radii `rounded-md`/`rounded-lg`.

## Theme behavior

- Dark theme is the default; `data-theme="light"` on `<html>` selects light.
- `ThemeProvider` + `useTheme()` manage state and persist the choice in
  `localStorage` (`kryomlabs-theme`).
- `useTheme()` also works outside a provider with standalone state.
- Contrast: orange is for fills, borders, and focus rings, never body text;
  colored text always uses the `-text` role tokens below.

## Contrast (measured, WCAG 2.2 AA)

Measured with the WCAG relative-luminance formula against the shipped token
values. Text target 4.5:1, UI boundaries and focus 3:1.

| Combination                        | Dark  | Light | Target |
| ---------------------------------- | ----- | ----- | ------ |
| primary text on app / surface      | 15.54 | 16.76 | 4.5    |
| secondary text on surface          | 7.98  | 9.44  | 4.5    |
| muted text on app                  | 5.05  | 5.14  | 4.5    |
| accent-ink on orange (primary btn) | 7.54  | 7.54  | 4.5    |
| white on danger-strong (btn)       | 5.90  | 5.90  | 4.5    |
| accent-text on badge tint          | 5.49  | 4.84  | 4.5    |
| teal-text on badge tint            | 5.80  | 5.04  | 4.5    |
| success-text on badge tint         | 4.87  | 4.64  | 4.5    |
| warning-text on badge tint         | 6.32  | 4.86  | 4.5    |
| danger-text on badge tint          | 5.35  | 4.96  | 4.5    |
| input border vs background         | 4.01  | 4.37  | 3      |
| container border vs background     | 3.36  | 3.26  | 3      |
| focus ring vs app                  | 7.54  | 4.60  | 3      |
| switch knob on track (off)         | 3.92  | 4.77  | 3      |
| switch knob on track (on)          | 7.54  | 7.54  | 3      |

Brand hex values are unchanged; the `-text`, `-strong`, `focus`, `line`,
and muted roles carry the accessible variants. Disabled states use
`opacity-50` and are exempt as inactive UI.

## Component inventory

18 primitives: Button, IconButton, Input, Textarea, Select, Checkbox,
Switch, Badge, Tooltip, Card, Divider, Tabs (+ TabsList, Tab, TabPanel),
Modal, Dropdown, Avatar, Skeleton, EmptyState, LoadingState.

Layout: AppShell, TopHeader, Sidebar (responsive overlay on mobile),
Main, PageHeader, Breadcrumbs.

Conventions: `className` merges last and wins; sizes `sm`/`md`/`lg`
default `md`; labels associate via generated ids; dialogs, menus, tabs,
and switches follow ARIA patterns with Escape, arrow-key, and focus
support. Modal traps Tab focus, marks the background `inert`, restores
focus on close, and supports nesting; transitions and animations respect
`prefers-reduced-motion`.

## Limitations

- No dedicated scroll handling for very tall modals.
- No viewport-collision repositioning for Dropdown and Tooltip.
- No manual screen-reader verification has been performed.
- Light-theme pixel-level browser verification was not completed.

Contrast ratios above are measured values for the documented pairs, not a
full WCAG certification.

## Usage

```css
/* app entry CSS: theme must load inside the Tailwind import graph */
@import 'tailwindcss';
@import '@kryomlabs/ui/styles.css';

@source '../../../packages/ui/src';
```

```tsx
import { Badge, Button, Card, Modal, ThemeProvider } from '@kryomlabs/ui';

<ThemeProvider>
  <Card>
    <Badge variant="teal">KryomLabs</Badge>
    <Button variant="secondary" onClick={open}>
      Details
    </Button>
    <Modal open={open} onClose={close} title="Details">
      Content
    </Modal>
  </Card>
</ThemeProvider>;
```

Product screens (including the Command Center) are out of scope for this
milestone; they will compose these primitives later.
