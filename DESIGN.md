---
name: Brax Design System
description: The Brax profile. A warm, tactile instrument panel for building and watching agent work.
colors:
  signal-orange: "#F3680F"
  signal-orange-bright: "#FD7933"
  signal-orange-deep: "#D25200"
  canary: "#F2C200"
  racing-green: "#0E4D2E"
  baby-blue: "#4F9BE0"
  mist: "#F8FBFA"
  paper: "#FFFFFF"
  fog: "#EEF1F0"
  hairline: "#DDE0DF"
  input-edge: "#C4C8C7"
  slate: "#696D6B"
  nardo: "#8E9492"
  graphite: "#181A19"
  ink: "#101211"
  night: "#090A0A"
  fault-red: "#DF2225"
  go-green: "#2E9E52"
  caution-amber: "#E9AB2B"
  info-blue: "#3A84CA"
typography:
  display-large:
    fontFamily: "Geist, Geist Variable, Inter, Inter Variable, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 800
    lineHeight: "40px"
    letterSpacing: "-1px"
  heading-h1:
    fontFamily: "Geist, Geist Variable, Inter, Inter Variable, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "34px"
    letterSpacing: "-0.6px"
  heading-h2:
    fontFamily: "Geist, Geist Variable, Inter, Inter Variable, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: "28px"
    letterSpacing: "-0.4px"
  heading-h3:
    fontFamily: "Geist, Geist Variable, Inter, Inter Variable, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: "24px"
    letterSpacing: "-0.2px"
  body-base:
    fontFamily: "Inter, Inter Variable, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: "22px"
    letterSpacing: "0px"
  body-strong:
    fontFamily: "Inter, Inter Variable, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "22px"
    letterSpacing: "0px"
  body-small:
    fontFamily: "Inter, Inter Variable, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: "20px"
    letterSpacing: "0px"
  label-base:
    fontFamily: "Inter, Inter Variable, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0px"
  label-small:
    fontFamily: "Inter, Inter Variable, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0.1px"
  label-mono:
    fontFamily: "Geist Mono, Geist Mono Variable, ui-monospace, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "14px"
    letterSpacing: "0.6px"
  code-base:
    fontFamily: "Geist Mono, Geist Mono Variable, ui-monospace, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: "20px"
    letterSpacing: "0px"
rounded:
  xs: "2px"
  control-sm: "4px"
  control: "6px"
  control-lg: "8px"
  container: "10px"
  container-lg: "14px"
  container-xl: "20px"
  full: "9999px"
spacing:
  half: "2px"
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
components:
  button-primary:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.mist}"
    typography: "{typography.label-base}"
    rounded: "{rounded.control-lg}"
    padding: "12px 16px"
  button-accent:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ink}"
    typography: "{typography.label-base}"
    rounded: "{rounded.control-lg}"
    padding: "12px 16px"
  button-secondary:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.graphite}"
    typography: "{typography.label-base}"
    rounded: "{rounded.control-lg}"
    padding: "12px 16px"
  button-destructive:
    backgroundColor: "{colors.fault-red}"
    textColor: "{colors.mist}"
    typography: "{typography.label-base}"
    rounded: "{rounded.control-lg}"
    padding: "12px 16px"
  button-small:
    typography: "{typography.label-small}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body-small}"
    rounded: "{rounded.control-lg}"
    padding: "8px 12px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.container-lg}"
    padding: "24px"
  status-badge:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.ink}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.control-sm}"
    padding: "4px 8px"
  badge:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.graphite}"
    typography: "{typography.label-small}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  tab:
    textColor: "{colors.slate}"
    typography: "{typography.label-base}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  sidebar-item-active:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.ink}"
    typography: "{typography.label-base}"
    rounded: "{rounded.control-lg}"
    padding: "8px"
---

# Design System: Brax Design System

This file records the **Brax profile**, the first and current look of the system. Values come from the Figma file `DrhKpTvm61wOCmS26pJDN4` through `scripts/build.py`. Frontmatter shows the light, comfortable, orange defaults. The generated files (`css/brax.css`, `css/tailwind.css`, `swift/BraxTokens.swift`, `BraxTheme.kt`) stay the source for code. If this file and those disagree, those win and this file is stale.

## Overview

**Creative North Star: "The Instrument Panel"**

The Brax profile reads like a well-made instrument panel: quiet neutral surfaces, clear readouts, and one signal color that tells you where to look. Everything is legible at a glance. Status lives in short mono labels, the way a gauge labels its dial. Nothing decorates; everything reports.

It is also warm and tactile. Controls press in under your finger, with a small inset shadow and a slight scale, so the panel feels like physical switches and not flat pixels. The signal color is a warm orange, the grays carry a faint green tint instead of cold blue, and the words are plain and kind ("Needs you", "Not now"). Precision without coldness.

The look stays the same across five switches: theme, accent, density, motion and expression. A switch changes how loud, dense or springy the panel is. It never changes what the panel is.

It rejects generic SaaS (purple gradients, glossy hero cards), glassmorphism (frosted blur, glowing edges), heavy floating shadows, and neon or gamer styling.

**Key Characteristics:**
- Calm green-tinted neutrals with one warm signal accent.
- Mono uppercase labels for status, meta and evidence.
- Borders draw structure; shadows only lift.
- Tactile press on every control, tuned by the Expression switch.
- Small, tight type sizes (13px to 15px for most UI) built for long sessions.
- Same tokens and names on web, SwiftUI and Compose.

## Colors

A near-monochrome panel of tinted grays, lit by a single warm signal color and four quiet status colors.

### Primary

- **Signal Orange** (#F3680F light, Signal Orange Bright #FD7933 dark): the accent (`--accent`). Accent buttons, the active tab underline, the active sidebar bar, checked radios, "In review" status. Text on it is Ink (#101211), not white.
- **Signal Orange Deep** (#D25200): the focus ring in light mode (`--ring`), darker than the fill so the ring stays visible next to an accent button.

### Secondary

The accent is swappable with `data-accent`. Each one names a real paint or color and brings its own fill, on-color and ring:
- **Canary** (#F2C200, dark #FFD43B, ring #8D6D00): bright and cheerful. Ink text.
- **Racing Green** (#0E4D2E, dark #3F8F63): deep and serious. The only accent that takes light Mist text in light mode.
- **Baby Blue** (#4F9BE0, dark #8CC4F4, ring #2A75BA): soft and calm. Ink text.

### Neutral

- **Mist** (#F8FBFA): page background in light mode. Also text on Graphite buttons.
- **Paper** (#FFFFFF): cards, popovers and inputs in light mode.
- **Fog** (#EEF1F0): secondary and muted fills, hover backgrounds, status badge fill.
- **Hairline** (#DDE0DF): borders in light mode. Dark mode uses white at 10%.
- **Input Edge** (#C4C8C7): input borders in light mode. Dark mode uses white at 14%.
- **Slate** (#696D6B): muted text in light mode.
- **Nardo** (#8E9492): muted text in dark mode. Named after the car paint.
- **Graphite** (#181A19): the primary button in light mode, popovers in dark mode.
- **Ink** (#101211): body text in light mode, cards in dark mode.
- **Night** (#090A0A): page background in dark mode.

### Status

- **Fault Red** (#DF2225, dark #F14D4C): destructive and failed.
- **Go Green** (#2E9E52, dark #4CB86A): success and done.
- **Caution Amber** (#E9AB2B, dark #F3B94C): warning and "Needs you".
- **Info Blue** (#3A84CA, dark #61A3E6): info, working and checking.

Each status has a subtle tint (12% to 18% alpha) for badge and alert fills. A separate 8-color chart palette (`--chart-1` to `--chart-8`) has light and dark values and is used only for data.

### Named Rules

**The One Signal Rule.** One accent per surface. If two things are orange, one of them is wrong.

**The Label Carries Meaning Rule.** Status colors are hints, never the only signal. Every status dot sits next to a word, and tinted badges keep Ink text because green, blue and amber are too light for small text in light mode.

## Typography

**Display Font:** Geist (fallback Inter, system-ui). Tight negative tracking, heavy weights, for headings only.
**Body Font:** Inter (fallback system-ui). Medium weight (500) as the reading default, so small sizes stay solid.
**Label and Code Font:** Geist Mono (fallback ui-monospace, Menlo). The panel's readout voice.

### Hierarchy

- **Display Large** (800, 36px, 40px line, -1px): one per page at most, for a page title that needs presence.
- **Heading H1 / H2 / H3** (700 / 700 / 600, 28 / 22 / 17px): page, section and card titles. H3 is the card and dialog title.
- **Body Base** (500, 15px, 22px line): chat messages and main reading text.
- **Body Strong** (600, 15px): row titles and option labels.
- **Body Small** (500, 13px, 20px line): descriptions, card content, input text.
- **Label Base / Label Small** (600, 13px / 12px): buttons, tabs, sidebar items, badges.
- **Label Mono** (600, 11px, 14px line, +0.6px, uppercase): status badges, group labels, meta, counts, "Recommended", "Evidence".
- **Code Base** (Geist Mono 500, 13px, 20px line): code, diffs, evidence lines, task meta.

### Named Rules

**The Readout Rule.** Anything that reports state (status, counts, timestamps, IDs) is set in Label Mono. Anything a person reads as prose is Inter.

## Layout

- **Spacing scale:** 2, 4, 8, 12, 16, 24, 32, 48, 64px (`p-brax-half` to `p-brax-8`). Compact density tightens it to 1, 2, 6, 8, 12, 16, 24, 32, 48px with the same names, so layouts never change their classes to get denser.
- **Rhythm:** controls use 8px to 12px gaps, cards use 24px padding and 12px internal gaps, sections use 48px.
- **Breakpoints:** 640, 768, 1024, 1280, 1536px.
- **Containers:** the gallery uses a 1100px max width with 32px side padding and grids of 1, 2 or 3 columns. The sidebar is 240px wide.

## Elevation & Depth

Flat by default, with structure from 1px hairline borders and tonal steps (Mist page, Paper card, Fog fill). Shadows exist only to lift, and they grow with the Expression switch.

**Shadow Vocabulary:**
- **Subtle** (`0 1px 2px rgb(0 0 0 / 0.06)`): cards, as a faint lift on top of their border.
- **Raised** (`0 2px 6px -1px rgb(0 0 0 / 0.08), 0 1px 2px rgb(0 0 0 / 0.05)`): raised controls. Expressive: 6px offset, 18px blur.
- **Overlay** (`0 12px 32px -8px rgb(0 0 0 / 0.18), 0 4px 8px -2px rgb(0 0 0 / 0.06)`): menus, dialogs, sheets, toasts. Expressive: 20px offset, 48px blur.
- **Press** (`inset 0 1px 2px rgb(0 0 0 / 0.22)`): the pressed state of every control. Expressive: 2px offset, 5px blur.

Modal surfaces sit on a scrim of Night at 40%.

### Named Rules

**The Borders First Rule.** Every card and panel has a hairline border. A shadow never replaces it.

**The Pressed Switch Rule.** Pressing a control scales it to 0.97 (expressive 0.94) and adds the inset Press shadow. Reduced motion removes the scale.

## Shapes

Gently rounded, never pill-shaped except where a shape means "tag".
- **Controls:** 8px (`control-lg`) for buttons, inputs, sidebar items and option rows; 6px for small buttons and tabs; 4px for status badges.
- **Containers:** 10px for inner panels (evidence, messages), 14px for cards and decision cards, 20px for the largest sheets.
- **Full round:** badges, avatars, radio dots, status dots.
- **Borders:** 1px hairline everywhere, 1.5px for strong edges (selected options, hollow dots, radios), 2px for focus.
- **Focus:** a 2px outline in the ring color, offset 2px outside buttons and inset 1px on inputs.

## Components

### Buttons

Solid and quiet, with a physical press.
- **Shape:** 8px radius, 12px by 16px padding, Label Base text, 16px icons. Small: 6px radius, 8px by 12px, Label Small, 14px icons. Icon: 8px padding.
- **Variants:** Primary (Graphite on Mist), Accent (Signal Orange with Ink text), Secondary (Fog), Outline (hairline border, transparent), Ghost (transparent), Destructive (Fault Red).
- **States:** hover drops filled variants to 90% opacity and gives outline and ghost a Fog fill. Press scales and insets. Focus shows the 2px ring. Disabled drops to 45% opacity and ignores the pointer.

### Inputs

- **Shape:** Paper fill, 1px Input Edge border, 8px radius, 8px by 12px padding, Body Small text, Slate placeholder.
- **States:** focus draws a 2px ring inset by 1px. Invalid turns the border Fault Red. Disabled fills with Fog. Always wrapped in a Field for the label and the error hint.

### Cards

- Paper fill, hairline border, 14px radius, 24px padding, 12px gaps, Subtle shadow. Title is Heading H3, body is Body Small in muted text.

### Badges

- **Badge:** fully round, 2px by 8px padding, Label Small. Neutral is Fog. Status tones use the subtle tint with Ink text and a colored dot.
- **Status Badge:** 4px radius, Fog fill, hairline border, Label Mono, with a 6px dot. Eight task states: Queued and Cancelled (hollow dot), Working and Checking (Info Blue), In review (accent), Needs you (Caution Amber), Done (Go Green), Failed (Fault Red).

### Navigation

- **Tabs:** Label Base in muted text, 6px radius, Fog hover. The active tab turns Ink and gets a 2px accent underline that slides between tabs.
- **Sidebar items:** Label Base in muted text, 8px radius, 8px padding. Active items fill with Fog, turn Ink, and show a 3px accent bar on the left. Group labels and counts are Label Mono.

### Decision Card (signature)

The panel's main control for agent work: one question, the evidence, the options, one recommendation.
- Card shape (Paper, hairline, 14px radius, 24px padding, 16px gaps). A Status Badge and mono meta on top, the question as Heading H3, the "what" as Body Small.
- Evidence sits in a Fog panel (10px radius, 12px padding) under a Label Mono "Evidence" header, with lines in Code Base.
- Options are 8px-radius rows with a hairline border. The selected row gets a 1.5px ring-colored border and a Fog fill. The recommended option is pre-selected and labelled "Recommended" in Label Mono.
- Actions sit bottom right: a Ghost "Not now" and an Accent "Confirm".

### Other agent components

Task Row (Body Strong title, Code Base meta, Status Badge), Message (Label Mono name, Body Base text, your own messages on Fog), Composer, Code Block and Diff Block all follow the same rules. See `registry/brax/components/`.

## Do's and Don'ts

### Do:
- **Do** use Brax token classes only: `bg-accent`, `p-brax-4`, `rounded-control-lg`, `type-label-mono`, `shadow-brax-overlay`, `duration-(--duration-fast)`.
- **Do** give every card and panel a 1px hairline border, and let the Subtle shadow only lift it.
- **Do** put a word next to every status color.
- **Do** set status, counts, IDs and meta in Label Mono (11px, uppercase, +0.6px).
- **Do** use Ink text on Signal Orange, Canary and Baby Blue fills.
- **Do** use the press feedback (scale 0.97 and the inset Press shadow) on every pressable control.
- **Do** check every new screen in light and dark, all four accents, and compact density.

### Don't:
- **Don't** use raw hex, px spacing or ms values in components.
- **Don't** use more than one accent-colored element competing on a surface.
- **Don't** build generic SaaS styling: purple gradients, glossy hero cards, marketing gloss.
- **Don't** use glassmorphism: frosted blur panels or glowing edges.
- **Don't** float cards on heavy shadows. Overlay shadows are for menus, dialogs, sheets and toasts only.
- **Don't** use neon or gamer styling: saturated glows or neon edges on dark.
- **Don't** put white text on Signal Orange.
- **Don't** hand-edit generated token files. Change Figma, re-export, run `python3 scripts/build.py`.
