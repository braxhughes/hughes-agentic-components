# Button (md, sm, icon) (@brax/button)

Use for every clickable action. Variants primary, accent, secondary, outline, ghost, destructive; sizes md, sm and icon; optional leading icon prop. Built on Base UI Button.

## Install

```bash
npx shadcn@latest add @brax/button
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Button, buttonVariants } from "@/components/ui/button"
```

## Usage

Button:

```tsx
<Button variant="accent" size="md" icon={<Plus />}>Label</Button>
```

Button · Small:

```tsx
<Button variant="secondary" size="sm">Label</Button>
```

Icon Button:

```tsx
<Button variant="ghost" size="icon" aria-label="More"><Ellipsis /></Button>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Button | Style | `variant: primary\|accent\|secondary\|outline\|ghost\|destructive` |
| Button | Label | `children` |
| Button | Show icon + Icon | `icon` |
| Button | State | `runtime (hover, active, focus-visible, disabled)` |
| Button · Small | Style | `variant` |
| Button · Small | Label | `children` |
| Button · Small | Show icon + Icon | `icon` |
| Icon Button | Style | `variant: primary\|secondary\|outline\|ghost` |
| Icon Button | Icon | `children (lucide-react icon)` |

## Props (from source)

```ts
type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    /** Leading icon (Figma: Show icon + Icon). */
    icon?: React.ReactNode
  }
```

## Design notes

Figma: Button (md), Button · Small (sm), Icon Button (icon). Style -> variant. State is runtime (hover, active, focus-visible, disabled).

## Rules

- One accent or primary button per view: the main action.
- size="icon" needs aria-label.
- Do not restyle with raw colors; pick a variant.

## Dependencies

- npm: `@base-ui/react`, `class-variance-authority`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/button.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/button.tsx)
