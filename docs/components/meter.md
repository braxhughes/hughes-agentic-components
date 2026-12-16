# Meter (@brax/meter)

Use to show a level out of 10 as segments, such as quota or load. Segments fill with the accent color and turn warning when full.

## Install

```bash
npx shadcn@latest add @brax/meter
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Meter } from "@/components/meter"
```

## Usage

Meter:

```tsx
<Meter level={8} label="Quota" />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Meter | Level | `level (0-10)` |

## Props (from source)

```ts
type MeterProps = Omit<React.ComponentProps<"div">, "children"> & {
  level: number
  label?: React.ReactNode
  segments?: number
  showValue?: boolean
}
```

## Design notes

Figma: Meter. TE-style segments for levels like quota or load (0-10). Full = warning.

## Dependencies

- npm: none
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/components/meter.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/components/meter.tsx)
