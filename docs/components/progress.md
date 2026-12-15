# Progress Bar (@brax/progress)

Use for a determinate progress bar from 0 to 100 with a label, such as checks passed. For an unknown duration use Spinner; for a quota level use Meter.

## Install

```bash
npx shadcn@latest add @brax/progress
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Progress } from "@/components/ui/progress"
```

## Usage

Progress Bar:

```tsx
<Progress value={50} label="Checks" />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Progress Bar | Value | `value (0-100)` |
| Progress Bar | Label | `label` |

## Props (from source)

```ts
type ProgressProps = ProgressPrimitive.Root.Props & { label?: React.ReactNode; showValue?: boolean }
```

## Design notes

Figma: Progress Bar. Real values only. Accent while running, success at 100%.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/progress.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/ui/progress.tsx)
