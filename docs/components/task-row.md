# Task Row (@brax/task-row)

Use for one task in a list: title, meta line (branch, worker, SHA) and a StatusBadge, with selected and hover states.

## Install

```bash
npx shadcn@latest add @brax/task-row
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { TaskRow } from "@/components/task-row"
```

## Usage

Task Row:

```tsx
<TaskRow title="..." meta="branch · worker · sha" state="working" selected />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Task Row | Title | `title` |
| Task Row | Meta | `meta` |
| Task Row | Status | `state (StatusBadge)` |
| Task Row | State | `selected (hover runtime)` |

## Props (from source)

```ts
type TaskRowProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  meta?: React.ReactNode
  state: TaskState
  selected?: boolean
}
```

## Design notes

Figma: Task Row. Title (Body/Strong), meta line in mono, status badge on the right. Pass onClick (or render it inside a link) to make it interactive.

## Dependencies

- npm: none
- registry: `@brax/tokens`, `@brax/status-badge`, `@brax/utils`

Source: [registry/brax/components/task-row.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/components/task-row.tsx)
