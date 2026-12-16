# Slider (@brax/slider)

Use to pick a number in a small range with a label and live value, such as max workers.

## Install

```bash
npx shadcn@latest add @brax/slider
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.1/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Slider } from "@/components/ui/slider"
```

## Usage

Slider:

```tsx
<Slider label="Max workers" value={2} min={1} max={3} />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Slider | Value | `value` |
| Slider | Label | `label` |

## Props (from source)

```ts
type SliderProps = SliderPrimitive.Root.Props & { label?: React.ReactNode; showValue?: boolean }
```

## Design notes

Figma: Slider. Mono label on the left, current value on the right, accent fill.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/slider.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.1/registry/brax/ui/slider.tsx)
