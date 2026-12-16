# Spinner (@brax/spinner)

Use for a short wait of unknown length, in sm, md or lg. Prefer Skeleton when the layout of the coming content is known.

## Install

```bash
npx shadcn@latest add @brax/spinner
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.1/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Spinner } from "@/components/ui/spinner"
```

## Usage

Spinner:

```tsx
<Spinner size="md" />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Spinner | Size | `size: sm\|md\|lg` |

## Props (from source)

```ts
type SpinnerProps = React.ComponentProps<"svg"> & { size?: keyof typeof sizes; label?: string }
```

## Design notes

Figma: Spinner. Size -> size. Use only where there is no real progress to show.

## Dependencies

- npm: `lucide-react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/spinner.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.1/registry/brax/ui/spinner.tsx)
