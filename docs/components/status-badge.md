# Status Badge (@brax/status-badge)

Use for the lifecycle state of a task or agent run: queued, working, checking, in-review, needs-you, done, failed, cancelled.

## Install

```bash
npx shadcn@latest add @brax/status-badge
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.1/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { StatusBadge } from "@/components/status-badge"
```

## Usage

Status Badge:

```tsx
<StatusBadge state="needs-you" />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Status Badge | State | `state: queued\|working\|checking\|in-review\|needs-you\|done\|failed\|cancelled` |

## Props (from source)

```ts
type StatusBadgeProps = Omit<React.ComponentProps<"span">, "children"> & {
  state: TaskState
  /** Override the label text (defaults to the state name). */
  label?: string
}
```

## Design notes

Figma: Status Badge. State -> state. The label always carries the meaning; the dot is a hint.

## Rules

- Use these exact states; do not invent new ones.

## Dependencies

- npm: none
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/components/status-badge.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.1/registry/brax/components/status-badge.tsx)
