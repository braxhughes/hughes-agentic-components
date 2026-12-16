# Skeleton (@brax/skeleton)

Use as a loading placeholder in the shape of the content that is coming: line, block or circle.

## Install

```bash
npx shadcn@latest add @brax/skeleton
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Skeleton } from "@/components/ui/skeleton"
```

## Usage

Skeleton:

```tsx
<Skeleton shape="line" className="w-60" />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Skeleton | Shape | `shape: line\|block\|circle` |

## Props (from source)

```ts
type SkeletonProps = React.ComponentProps<"div"> & { shape?: keyof typeof shapes }
```

## Design notes

Figma: Skeleton. Shape -> shape. Size it with className (h-3 w-60, size-10...).

## Dependencies

- npm: none
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/skeleton.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/skeleton.tsx)
