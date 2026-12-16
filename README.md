# Hughes Agentic Components

The Brax Design System as code, built so coding agents can use it. A shadcn registry of 38 React components (Tailwind v4, Base UI) plus one token layer, and the same tokens for SwiftUI and Jetpack Compose. Figma is the source of truth; this repo turns it into code and CI checks every change.

- **Gallery:** every component in every mode, with install commands. [Open the gallery](https://claude.ai/artifact/J85zBT8Y44YczTLc1wdDmK), or run `npm ci && npm run gallery`.
- **For agents:** [`llms.txt`](https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/llms.txt) (index), [`docs/components/`](docs/components) (one page per component), [`figma/figma-map.json`](figma/figma-map.json) (Figma component to code), and an installable skill (`@brax/agent-skill`).
- **Figma library:** [Brax Design System](https://www.figma.com/design/DrhKpTvm61wOCmS26pJDN4) (42 components, 80 icons, 168 variables).
- **Decisions record:** `docs/Brax-Design-System-Decisions.pdf`.

## Quick start (React + Tailwind v4)

In a project with a `components.json` (run `npx shadcn@latest init` first if it has none):

```bash
npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json
npx shadcn@latest add @brax/button
```

That is all. The first `@brax` install also brings `@brax/tokens`: the colors, spacing, radius, type, motion, shadows, fonts and `type-*` utilities, written into your CSS file. It replaces shadcn's default colors, so Brax and stock shadcn components look the same.

More:

```bash
npx shadcn@latest add @brax/all           # every component
npx shadcn@latest add @brax/agent-skill   # teaches Claude Code and Codex the rules (.claude/skills, .agents/skills)
npx shadcn@latest view @brax/decision-card # read an item before installing it
```

Pin the tag in the URL (`v1.4.2`) so an update never changes a project by surprise. The shadcn MCP server (`npx shadcn@latest mcp init --client claude`) lets an agent list, search and install `@brax` items by name.

## The five switches

Every token responds to five modes, set as HTML attributes on `<html>` or any element:

| Switch | Attribute | Values | Default |
|---|---|---|---|
| Theme | `data-theme` | `light`, `dark` | follows the OS. A `.dark` class also works. |
| Accent | `data-accent` | `orange`, `canary`, `racing-green`, `baby-blue` | orange |
| Density | `data-density` | `comfortable`, `compact` | comfortable |
| Motion | `data-motion` | `precise`, `fluid` | precise |
| Expression | `data-expression` | `tactile`, `expressive` | tactile |

Products follow the OS theme by default and offer a Light / Dark / System toggle (`@brax/toggle-group`). Reduced motion zeroes durations and press scale automatically.

## Rules for code that uses it

- Install components; do not copy them from the gallery.
- Style with tokens only: `bg-accent`, `text-muted-foreground`, `p-brax-4`, `gap-brax-3`, `rounded-control-lg`, `type-body-small`, `type-label-mono`, `shadow-brax-overlay`, `duration-(--duration-fast)`, `ease-standard`. No raw hex, px spacing or ms.
- Pick a variant or tone instead of overriding colors. One primary or accent action per view.
- Wrap Input, Textarea and Select in `Field`. Mount `<Toaster />` and `<TooltipProvider>` once near the root.
- Strict-CSP apps (no `'unsafe-inline'` in `style-src`): wrap the root in `<CSPProvider disableStyleElements>` from `@base-ui/react/csp-provider`. Select is the only component that would otherwise inject a `<style>` tag.
- Motion is CSS only: durations, eases, press scale and shadows follow the switches and reduced motion.

## Components

| Figma | Install | Figma | Install |
|---|---|---|---|
| Button, Button · Small, Icon Button | `@brax/button` | Tab, Tabs | `@brax/tabs` |
| Status Badge | `@brax/status-badge` | Sidebar Item | `@brax/sidebar` |
| Badge | `@brax/badge` | Breadcrumb | `@brax/breadcrumb` |
| Avatar | `@brax/avatar` | Task Row | `@brax/task-row` |
| Kbd | `@brax/kbd` | Card | `@brax/card` |
| Input (+ label) | `@brax/input` `@brax/field` | Decision Card | `@brax/decision-card` |
| Textarea | `@brax/textarea` | Disclosure | `@brax/collapsible` |
| Select | `@brax/select` | Table Row, Table | `@brax/table` |
| Checkbox | `@brax/checkbox` | Message | `@brax/message` |
| Radio | `@brax/radio-group` | Composer | `@brax/composer` |
| Switch | `@brax/switch` | Code Block | `@brax/code-block` |
| Slider | `@brax/slider` | Diff Block | `@brax/diff-block` |
| Segmented Control | `@brax/toggle-group` | Progress Bar | `@brax/progress` |
| Menu, Menu Item | `@brax/dropdown-menu` | Meter | `@brax/meter` |
| Tooltip | `@brax/tooltip` | Alert | `@brax/alert` |
| Toast | `@brax/toast` | Spinner | `@brax/spinner` |
| Dialog | `@brax/alert-dialog` | Skeleton | `@brax/skeleton` |
| Command Palette | `@brax/command` | Empty State | `@brax/empty-state` |
| Sheet | `@brax/sheet` | | |

Props match the Figma properties: `Style=Accent` is `variant="accent"`, `Tone=Error` is `tone="error"`. Each component's page in `docs/components/` has its usage, props from source and rules.

## Tokens without the components

For plain CSS or a non-shadcn Tailwind v4 app, install the package and import the two files:

```bash
npm i github:braxhughes/hughes-agentic-components#v1.4.2
```

```css
@import "tailwindcss";
@import "@brax/design-system/css/brax.css";
@import "@brax/design-system/css/tailwind.css";
```

If the project already has shadcn's default theme (`:root { --background: ... }` and `.dark { ... }` blocks), use `@brax/tokens` instead, or delete those blocks: they come later in the file and override the Brax values. Fonts: bundle Geist, Geist Mono and Inter (`@fontsource-variable/*` works as is). Apps that must not depend on GitHub at build time can vendor `css/brax.css`, `css/tailwind.css` and `js/tokens.ts` unchanged and record the version.

```ts
import { motionPrecise } from "@brax/design-system/js/tokens";
<motion.button whileTap={{ scale: 0.97 }} transition={motionPrecise.spring.default} />
```

### SwiftUI

In Xcode: File, Add Package Dependencies, enter `https://github.com/braxhughes/hughes-agentic-components`, pick the version rule "Up to Next Major" from `1.4.2`, add the `BraxTokens` library. 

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

## What's inside

| Path | What it is |
|---|---|
| `tokens/figma-export.json` | Raw export from Figma (source for the token build) |
| `scripts/build.py` | Generates `css/`, `js/`, `tokens/brax.tokens.json`, `swift/`, `android/` from the export |
| `registry/brax/` | Component source (React, Tailwind v4, Base UI) and the agent skill |
| `registry/items.json` | Hand-edited registry metadata: names, files, dependencies, descriptions, rules |
| `scripts/registry.mjs` | Generates `registry.json` (with the tokens, all and agent-skill items), `llms.txt`, `docs/components/` and `site/catalog.json` |
| `r/` | Built registry files that projects install from (`npm run registry`) |
| `figma/figma-map.json` | Every Figma component mapped to its web, SwiftUI and Compose counterpart and props |
| `site/` | The gallery and the CI scripts that render it and install the registry into a stock shadcn project |
| `PRODUCT.md`, `DESIGN.md`, `.impeccable/` | Impeccable context: who the system is for, and the Brax look as agents should read it |
| `docs/profiles-brief.md`, `HANDOFF.md` | Plan for profiles (swappable whole looks) and where work stands. Not started |

## Code Connect substitute

Figma's Code Connect needs an Organization or Enterprise plan. This system gets the same result three ways:

1. **Every variable carries code names** for Web, iOS and Android, so Figma Dev Mode and the Figma MCP output `var(--card)`, `BraxColor.card` and `BraxTheme.colors.card` instead of raw hex values.
2. **Every component's description ends with a `[code]` block**: the import, a JSX example, how each Figma property maps to a code prop, and the SwiftUI and Compose equivalents. AI agents read these through the Figma MCP.
3. **`figma/figma-map.json`** holds the same mapping as data, so tools and agents can look up "Figma Button, Style=Accent" and get `<Button variant="accent">`.

Rule for building components in code: **prop names and values match the Figma property names**, lower-kebab-case (`Style=Accent` becomes `variant="accent"`, `State` is runtime).

## Update

1. Tokens: change the variables in Figma, republish the library, re-export to `tokens/figma-export.json` (ask Claude: "re-export the Brax Design System tokens"), run `python3 scripts/build.py`.
2. Components: edit `registry/brax/` and `registry/items.json`, run `npm run registry`, check `npm run gallery`.
3. Bump `version` in `package.json` (this also moves the pinned URLs in the generated docs), open a PR. CI fails if anything generated is out of date, if a fresh stock shadcn project that installs every item does not match the gallery pixel for pixel, or if the native builds break.
4. Merge. The Release workflow tags and releases the version. Bump the pin in each project when you want the change there.

Licenses: Lucide (ISC) and Phosphor (MIT) icons and the Geist and Inter fonts (OFL) are referenced as dependencies, not bundled here.
