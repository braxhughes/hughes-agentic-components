# Empty State (@brax/empty-state)

Use when a view has no content yet: icon, title, one line of guidance and one action.

## Install

```bash
npx shadcn@latest add @brax/empty-state
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { EmptyState } from "@/components/empty-state"
```

## Usage

Empty State:

```tsx
<EmptyState icon={<GitBranch />} title="No tasks yet" action={<Button variant="accent">Write a goal</Button>}>...</EmptyState>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Empty State | Title | `title` |
| Empty State | Body | `children` |
| Empty State | Show action | `action` |
| Empty State | Icon | `icon` |

## Props (from source)

```ts
type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  action?: React.ReactNode
}
```

## Design notes

Figma: Empty State. What is missing, why, and one action. The dashed hairline marks a placeholder area.

## Rules

- Give exactly one next action.

## Dependencies

- npm: none
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/components/empty-state.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/components/empty-state.tsx)
