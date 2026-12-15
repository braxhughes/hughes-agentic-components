# Badge (@brax/badge)

Use for a short label or count with a tone (neutral, accent, success, warning, destructive, info, outline). For task lifecycle states use StatusBadge instead.

## Install

```bash
npx shadcn@latest add @brax/badge
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Badge, badgeVariants } from "@/components/ui/badge"
```

## Usage

Badge:

```tsx
<Badge tone="success">Passed</Badge>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Badge | Tone | `tone: neutral\|accent\|success\|warning\|destructive\|info\|outline` |
| Badge | Label | `children` |

## Props (from source)

```ts
type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>
```

## Design notes

Figma: Badge. Tone -> tone. Tinted tones keep foreground text and show the tone on a dot, because green, blue and amber are too light for small text in light mode.

## Rules

- Keep the label to one or two words.

## Dependencies

- npm: `class-variance-authority`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/badge.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/ui/badge.tsx)
