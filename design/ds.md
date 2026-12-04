---
name: "Best Cart"
description: "Clean, calm, trustworthy mobile-first fintech design system in Brazilian Portuguese with deep indigo primary, semantic limit states, and light/dark parity."
---

## Overview

**Best Card** is a calm, trustworthy personal finance companion built to answer one question at a glance: *which credit card should I use today to maximize days until payment?* The aesthetic blends modern fintech clarity with generous whitespace, soft elevation, 20px rounded card surfaces, subtle card-brand gradients, and large, tabular numerals that make dates and limits effortless to scan.

Designed mobile-first (max-width 430px centered on desktop) with a minimum 44px touch target on every interactive control, the system supports both Light and Dark themes seamlessly.

## Colors

Deep Indigo (`#4F46E5`) anchors primary actions and navigation focus. Semantic status colors communicate limit health and cycle urgency without noise: Mint Green (`#10B981`) for healthy limits (<70% used), Amber (`#F59E0B`) for approaching limits (70–90% used), and Red (`#EF4444`) for over-limit or near-maxed states (>90% used). Card-brand swatch tokens allow each user card to carry its own recognizable identity gradient.

```yaml
colors:
  good: "#10B981"
  warning: "#F59E0B"
  danger: "#EF4444"
  card-purple: "#820AD1"
  card-purple-deep: "#5B0696"
  card-orange: "#EC7000"
  card-orange-deep: "#C25100"
  card-amber: "#FF7A00"
  card-amber-deep: "#D45800"
  card-charcoal: "#1F2937"
  card-charcoal-deep: "#0F172A"
  card-red: "#CC0000"
  card-red-deep: "#990000"
  card-indigo: "#4F46E5"
  card-indigo-deep: "#3730A3"
  card-emerald: "#059669"
  card-emerald-deep: "#047857"
  card-sky: "#0284C7"
  card-sky-deep: "#0369A1"
  light:
    primary: "#4F46E5"
    on-primary: "#FFFFFF"
    primary-container: "#E2DFFF"
    on-primary-container: "#1D00A5"
    secondary: "#006C49"
    on-secondary: "#FFFFFF"
    secondary-container: "#D1FAE5"
    on-secondary-container: "#065F46"
    tertiary: "#92400E"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FEF3C7"
    on-tertiary-container: "#78350F"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FEE2E2"
    on-error-container: "#991B1B"
    background: "#F8F8FC"
    on-background: "#1B1B24"
    surface: "#F8F8FC"
    surface-dim: "#DCD8E5"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F2FA"
    surface-container: "#ECEAF6"
    surface-container-high: "#E4E1EE"
    surface-container-highest: "#DDD9E8"
    on-surface: "#1B1B24"
    surface-variant: "#E3E0F4"
    on-surface-variant: "#464555"
    outline: "#777587"
    outline-variant: "#C7C4D8"
    inverse-surface: "#302F39"
    inverse-on-surface: "#F3EFFC"
    inverse-primary: "#C3C0FF"
  dark:
    primary: "#818CF8"
    on-primary: "#130D47"
    primary-container: "#3730A3"
    on-primary-container: "#E0E7FF"
    secondary: "#34D399"
    on-secondary: "#003824"
    secondary-container: "#064E3B"
    on-secondary-container: "#A7F3D0"
    tertiary: "#FBBF24"
    on-tertiary: "#451A03"
    tertiary-container: "#78350F"
    on-tertiary-container: "#FEF3C7"
    error: "#FCA5A5"
    on-error: "#450A0A"
    error-container: "#7F1D1D"
    on-error-container: "#FEE2E2"
    background: "#0F1017"
    on-background: "#E4E1EE"
    surface: "#0F1017"
    surface-dim: "#0B0C12"
    surface-bright: "#262734"
    surface-container-lowest: "#0A0B10"
    surface-container-low: "#171822"
    surface-container: "#1E1F2B"
    surface-container-high: "#272836"
    surface-container-highest: "#323344"
    on-surface: "#E4E1EE"
    surface-variant: "#323344"
    on-surface-variant: "#B8B6C8"
    outline: "#8E8C9F"
    outline-variant: "#38394B"
    inverse-surface: "#E4E1EE"
    inverse-on-surface: "#1B1B24"
    inverse-primary: "#4F46E5"
```

## Typography

**Inter** is used across all display, headline, body, and label roles for crisp legibility on mobile screens. Numerical values — days until due, BRL currency amounts, and closing dates — always use `tabular-nums` so ranked lists and live previews align cleanly.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.5px
```

## Layout & Spacing

A mobile-first single-column layout constrained to `max-w-[430px]` and centered on desktop viewports, respecting device safe-area insets (`env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`). All interactive targets — buttons, rows, icon actions, and swatches — maintain at least `44px` minimum height or tap area. Spacing follows a strict 4px/8px grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 28px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy is established primarily through tonal surface stepping (`surface` → `surface-container-lowest` for elevated cards in light mode, `surface-container` in dark mode) paired with soft, diffused ambient shadows (`shadow-sm`, `shadow-lg`) on hero cards, floating action buttons, and bottom sheets. Hairline borders (`outline-variant` at subtle opacity) define secondary card rows without heavy outlines.

## Shapes

Generous `20px` (`rounded-card`) corners define credit card tiles, hero cards, and primary containers, giving a tactile, wallet-like feel. Inputs and inner tiles step down to `12px` (`rounded-md`), while chips, pills, and progress bars use `9999px` (`rounded-full`). Bottom sheets round their top corners at `24px` (`rounded-xl`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  card: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, crisp, and purposeful. Button presses and swatch selections respond within `100ms`, while bottom sheets and dialogs slide or fade in with a smooth deceleration curve.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, clear, encouraging, and direct in Brazilian Portuguese (`pt-BR`). Avoid financial jargon or alarmist wording.
- **Capitalization:** Sentence case everywhere except small uppercase eyebrow badges (`USE HOJE`).
- **Currency & Dates:** Always format currency as `R$ 1.234,56` (comma decimal, dot thousands) and dates in natural pt-BR (`sexta, 4 de dezembro`, `15 jan`).
- **Actions:** Verb-first labels (`Salvar cartão`, `Atualizar usado`, `Adicionar cartão`, `Exportar backup (JSON)`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
