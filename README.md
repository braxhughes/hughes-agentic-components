# Brax Design System

One design system for every project. Figma is the source of truth; this repo turns it into code for the web, SwiftUI and Android Compose.

- **Figma library:** [Brax Design System](https://www.figma.com/design/DrhKpTvm61wOCmS26pJDN4) (42 components, 80 icons, 168 variables)
- **Decisions record:** `docs/Brax-Design-System-Decisions.pdf` (what Brax chose, what Claude chose, and why)
- **Component to code map:** `figma/figma-map.json` (the Code Connect substitute; see below)

## What's inside

| Path | What it is |
|---|---|
| `tokens/figma-export.json` | Raw export from Figma (source data for the build) |
| `tokens/brax.tokens.json` | Same tokens in DTCG format, modes under `$extensions["brax.modes"]` |
| `css/brax.css` | CSS variables for every token and every mode |
| `css/tailwind.css` | Tailwind v4 theme mapping (`bg-accent`, `rounded-control`, `p-brax-4`, `text-sm`, `ease-standard`...) |
| `js/tokens.ts` | Motion timing, eases and springs for the Motion library, plus accent names |
| `swift/BraxTokens.swift` | SwiftUI: `BraxColor.card`, `BraxSpace.s4`, `BraxRadius.control`, `BraxMotion.spring`... |
| `android/src/main/kotlin/dev/brax/design/BraxTheme.kt` | Compose: `BraxTheme { }`, `BraxTheme.colors.card`, `BraxTheme.space.s4`... |
| `figma/figma-map.json` | Every Figma component mapped to its web, SwiftUI and Compose counterpart and props |
| `scripts/build.py` | Regenerates every output from `tokens/figma-export.json` |

## The five switches

Every token responds to five modes. On the web they are HTML attributes, on any element:

| Switch | Attribute | Values | Default |
|---|---|---|---|
| Theme | `data-theme` | `light`, `dark` | follows the OS (`prefers-color-scheme`) |
| Accent | `data-accent` | `orange`, `canary`, `racing-green`, `baby-blue` | orange |
| Density | `data-density` | `comfortable`, `compact` | comfortable |
| Motion | `data-motion` | `precise`, `fluid` | precise |
| Expression | `data-expression` | `tactile`, `expressive` | tactile |

Products follow the OS theme by default and offer a Light / Dark / System toggle (Segmented Control in Figma). Reduced motion zeroes durations and press scale automatically.

## Use it

### Web (React + Tailwind v4 + shadcn)

```css
/* app/globals.css */
@import "tailwindcss";
@import "@brax/design-system/css/brax.css";
@import "@brax/design-system/css/tailwind.css";
```

```tsx
<html data-accent="orange" data-density="compact">
<button className="bg-accent text-accent-foreground rounded-control-lg px-brax-4 py-brax-3 ease-standard">Run checks</button>
```

```ts
import { motionPrecise } from "@brax/design-system/js/tokens";
<motion.button whileTap={{ scale: 0.97 }} transition={motionPrecise.spring.default} />
```

Fonts: bundle **Geist**, **Geist Mono** and **Inter** locally (for example `@fontsource/inter`, `geist`). Strict-CSP apps (like ade-spike's Electron renderer) need `font-src 'self'`. Icons: `lucide-react` (default, strokeWidth 2) or `@phosphor-icons/react` (weight="bold").

Install from GitHub until it is published: `npm i github:braxhughes/brax-design-system`.

### SwiftUI

Copy `swift/BraxTokens.swift` into the target (or add this repo as a Swift package later).

```swift
Text("Run checks")
    .font(.custom(BraxFont.sans, size: BraxFontSize.base))
    .padding(BraxSpace.s4)
    .background(BraxColor.accent, in: .rect(cornerRadius: BraxRadius.controlLg, style: .continuous))
    .foregroundStyle(BraxColor.accentForeground)
// Modes: BraxSettings.accent = .canary; BraxSettings.density = .compact
```

Colors use `BraxColor.*`, not `Color.*`, because SwiftUI already owns `Color.primary` and `Color.secondary`.

### Android Compose

Copy `android/src/main/kotlin/dev/brax/design/BraxTheme.kt` into your app module (package `dev.brax.design`).

```kotlin
BraxTheme(accent = BraxAccent.Canary, density = BraxDensity.Compact) {
    Box(Modifier.background(BraxTheme.colors.accent).padding(BraxTheme.space.s4))
}
```

## Code Connect substitute

Figma's Code Connect needs an Organization or Enterprise plan. This system gets the same result three ways:

1. **Every variable carries code names** for Web, iOS and Android, so Figma Dev Mode and the Figma MCP output `var(--card)`, `BraxColor.card` and `BraxTheme.colors.card` instead of raw hex values.
2. **Every component's description ends with a `[code]` block**: the import, a JSX example, how each Figma property maps to a code prop, and the SwiftUI and Compose equivalents. AI agents read these through the Figma MCP.
3. **`figma/figma-map.json`** holds the same mapping as data, so tools and agents can look up "Figma Button, Style=Accent" and get `<Button variant="accent">`.

Rule for building components in code: **prop names and values match the Figma property names**, lower-kebab-case (`Style=Accent` becomes `variant="accent"`, `State` is runtime).

## Update the tokens

1. Change the variables in Figma.
2. Re-export with the Figma MCP (ask Claude: "re-export the Brax Design System tokens to tokens/figma-export.json").
3. Run `python3 scripts/build.py` and commit the regenerated files.

Licenses: Lucide (ISC) and Phosphor (MIT) icons and the Geist and Inter fonts (OFL) are referenced as dependencies, not bundled here.
