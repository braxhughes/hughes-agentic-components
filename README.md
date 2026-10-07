# Brax Design System

One design system for every project. Figma is the source of truth; this repo turns it into code for the web, SwiftUI and Android Compose. CI builds and checks all three on every push.

- **Figma library:** [Brax Design System](https://www.figma.com/design/DrhKpTvm61wOCmS26pJDN4), published to Braxton's team (42 components, 80 icons, 168 variables). Turn it on in any file: Assets, Libraries, Brax Design System.
- **Decisions record:** `docs/Brax-Design-System-Decisions.pdf` (what Brax chose, what Claude chose, and why)
- **Component to code map:** `figma/figma-map.json` (the Code Connect substitute; see below)

## What's inside

| Path | What it is |
|---|---|
| `tokens/figma-export.json` | Raw export from Figma (source data for the build) |
| `tokens/brax.tokens.json` | Same tokens in DTCG format, modes under `$extensions["brax.modes"]` |
| `css/brax.css` | CSS variables for every token and every mode |
| `css/tailwind.css` | Tailwind v4 theme mapping (`bg-accent`, `rounded-control`, `p-brax-4`, `text-sm`, `ease-standard`...) |
| `js/tokens.ts`, `js/tokens.js` | Motion timing, eases and springs for the Motion library, plus accent names (TS types + plain JS) |
| `swift/BraxTokens.swift` | SwiftUI: `BraxColor.card`, `BraxSpace.s4`, `BraxRadius.control`, `BraxMotion.spring`... |
| `Package.swift` | Makes the repo a Swift package (product `BraxTokens`) |
| `android/src/main/kotlin/dev/brax/design/BraxTheme.kt` | Compose: `BraxTheme { }`, `BraxTheme.colors.card`, `BraxTheme.space.s4`... |
| `settings.gradle.kts`, `android/build.gradle.kts` | Gradle Android library module used by CI to compile the Compose file |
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

Pin a release tag (for example `v1.2.0`) so an update to the system never changes a project by surprise.

### Web (React + Tailwind v4 + shadcn)

```bash
npm i github:braxhughes/brax-design-system#v1.2.0
```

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

Fonts: bundle **Geist**, **Geist Mono** and **Inter** locally (for example `geist` and `@fontsource-variable/inter`). Strict-CSP apps (like ade-spike's Electron renderer) need `font-src 'self'`. Icons: `lucide-react` (default, strokeWidth 2) or `@phosphor-icons/react` (weight="bold").

Apps that must not depend on GitHub at build time can vendor the three files instead: copy `css/brax.css`, `css/tailwind.css` and `js/tokens.ts` unchanged and record the version (ade-spike does this).

### SwiftUI

In Xcode: File, Add Package Dependencies, enter `https://github.com/braxhughes/brax-design-system`, pick the version rule "Up to Next Major" from `1.2.0`, add the `BraxTokens` library. While the repo is private, Xcode needs your GitHub account (Xcode Settings, Accounts).

```swift
import BraxTokens

Text("Run checks")
    .font(.custom(BraxFont.sans, size: BraxFontSize.base))
    .padding(BraxSpace.s4)
    .background(BraxColor.accent, in: RoundedRectangle(cornerRadius: BraxRadius.controlLg, style: .continuous))
    .foregroundStyle(BraxColor.accentForeground)
```

- Colors use `BraxColor.*`, not `Color.*`, because SwiftUI already owns `Color.primary` and `Color.secondary`. `Color.brax(light:dark:)` makes your own appearance-aware colors.
- Modes: set `BraxSettings.accent`, `.density`, `.motion`, `.expression` at launch. To switch live from a settings screen, change the value and re-render the root view with `.id(BraxSettings.accent)`.
- Fonts: add the Geist, Geist Mono and Inter font files to the app target and list them under "Fonts provided by application" (`UIAppFonts`) in Info.plist.

### Android Compose

Copy `android/src/main/kotlin/dev/brax/design/BraxTheme.kt` into your app module (package `dev.brax.design`). It needs Compose UI and Foundation; CI compiles it against Compose BOM 2024.10.01.

```kotlin
BraxTheme(accent = BraxAccent.Canary, density = BraxDensity.Compact) {
    Box(Modifier.background(BraxTheme.colors.accent).padding(BraxTheme.space.s4))
}
```

Fonts: put the font files in `res/font` and build a `FontFamily` for each name in `BraxFonts`.

## Components in code

The Figma library has 42 components. This repo ships the **tokens** they are built from, plus `figma/figma-map.json`, which says what each component is called in code and how its Figma properties map to props. Project code builds components to that map (shadcn/ui first on the web), so a Figma `Button, Style=Accent` is always `<Button variant="accent">`.

## Code Connect substitute

Figma's Code Connect needs an Organization or Enterprise plan. This system gets the same result three ways:

1. **Every variable carries code names** for Web, iOS and Android, so Figma Dev Mode and the Figma MCP output `var(--card)`, `BraxColor.card` and `BraxTheme.colors.card` instead of raw hex values.
2. **Every component's description ends with a `[code]` block**: the import, a JSX example, how each Figma property maps to a code prop, and the SwiftUI and Compose equivalents. AI agents read these through the Figma MCP.
3. **`figma/figma-map.json`** holds the same mapping as data, so tools and agents can look up "Figma Button, Style=Accent" and get `<Button variant="accent">`.

Rule for building components in code: **prop names and values match the Figma property names**, lower-kebab-case (`Style=Accent` becomes `variant="accent"`, `State` is runtime).

## Update the tokens

1. Change the variables in Figma, then republish the library (Assets, Libraries, Publish).
2. Re-export with the Figma MCP (ask Claude: "re-export the Brax Design System tokens to tokens/figma-export.json").
3. Run `python3 scripts/build.py`, bump `version` in `package.json`, open a PR. CI fails if the generated files don't match the export.
4. Merge. The Release workflow tags and releases the new `package.json` version automatically. Bump the pin in each project when you want the change there.

Licenses: Lucide (ISC) and Phosphor (MIT) icons and the Geist and Inter fonts (OFL) are referenced as dependencies, not bundled here.
