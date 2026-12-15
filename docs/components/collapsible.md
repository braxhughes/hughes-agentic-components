# Disclosure (@brax/collapsible)

Use for a disclosure section with a title and meta line that opens to show details such as logs or events.

## Install

```bash
npx shadcn@latest add @brax/collapsible
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Collapsible } from "@/components/ui/collapsible"
```

## Usage

Disclosure:

```tsx
<Collapsible title="Inspect" meta="events · worktrees · logs">...</Collapsible>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Disclosure | State | `open` |
| Disclosure | Title | `title` |
| Disclosure | Meta | `meta` |

## Props (from source)

```ts
type CollapsibleProps = CollapsiblePrimitive.Root.Props & {
  title: React.ReactNode
  meta?: React.ReactNode
}
```

## Design notes

Figma: Disclosure. State -> open. Use it to keep detail (events, worktrees, logs) hidden by default.

## Dependencies

- npm: `@base-ui/react`, `lucide-react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/collapsible.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/ui/collapsible.tsx)
