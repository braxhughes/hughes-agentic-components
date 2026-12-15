# Segmented Control (@brax/toggle-group)

Use as a segmented control: a compact choice between two to four options, such as Light / Dark / System.

## Install

```bash
npx shadcn@latest add @brax/toggle-group
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
```

## Usage

Segmented Control:

```tsx
<ToggleGroup type="single" value="system"><ToggleGroupItem value="light">Light</ToggleGroupItem>...</ToggleGroup>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Segmented Control | Selected | `value` |

## Props (from source)

```ts
type ToggleGroupProps = Omit<ToggleGroupPrimitive.Props, "value" | "defaultValue" | "onValueChange" | "multiple"> & {
  type?: "single" | "multiple"
  value?: string | string[]
  defaultValue?: string | string[]
  onValueChange?: (value: string | string[]) => void
```

## Design notes

Figma: Segmented Control. Selected -> value. Single selection by default (type="single").

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/toggle-group.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/ui/toggle-group.tsx)
