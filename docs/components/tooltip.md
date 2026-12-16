# Tooltip (@brax/tooltip)

Use to label an icon-only control or show its shortcut on hover and focus. Wrap the app in TooltipProvider. Not for essential information.

## Install

```bash
npx shadcn@latest add @brax/tooltip
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip"
```

## Usage

Tooltip:

```tsx
<Tooltip content="Copy SHA" shortcut="⌘⇧C">{trigger}</Tooltip>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Tooltip | Text | `content` |

## Props (from source)

```ts
type TooltipProps = Omit<TooltipPrimitive.Root.Props, "children"> & {
  content: React.ReactNode
  shortcut?: React.ReactNode
  side?: TooltipPrimitive.Positioner.Props["side"]
  children: React.ReactElement
  className?: string
}
```

## Design notes

Figma: Tooltip. <Tooltip content="Copy SHA" shortcut="⌘⇧C"><Button .../></Tooltip> Put one <TooltipProvider> near the app root so neighbouring tooltips open instantly.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/tooltip.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/tooltip.tsx)
