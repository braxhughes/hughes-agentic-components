# Decision Card (@brax/decision-card)

Use when an agent needs a human decision: what is being asked, the evidence, two to four options with one recommended, and a confirm button.

## Install

```bash
npx shadcn@latest add @brax/decision-card
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { DecisionCard } from "@/components/decision-card"
```

## Usage

Decision Card:

```tsx
<DecisionCard title what evidence={[...]} options={[...]} recommended={0} onConfirm />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Decision Card | Title | `title` |
| Decision Card | What | `what` |

## Props (from source)

```ts
type DecisionCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  what?: React.ReactNode
  state?: TaskState
  meta?: React.ReactNode
  evidence?: React.ReactNode[]
  options?: DecisionOption[]
  /** Index of the recommended option; it is pre-selected and labelled. */
  recommended?: number
  confirmLabel?: string
  dismissLabel?: string
  onConfirm?: (optionIndex: number) => void
```

## Design notes

Figma: Decision Card. What is being asked, the evidence (mono), options with one recommendation, and the actions. Not for tool noise.

## Rules

- Always set recommended to the safest option.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/button`, `@brax/status-badge`, `@brax/utils`

Source: [registry/brax/components/decision-card.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/components/decision-card.tsx)
