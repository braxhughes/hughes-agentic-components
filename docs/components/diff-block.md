# Diff Block (@brax/diff-block)

Use to show a unified diff with added and removed lines colored and a filename header.

## Install

```bash
npx shadcn@latest add @brax/diff-block
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { DiffBlock } from "@/components/diff-block"
```

## Usage

Diff Block:

```tsx
<DiffBlock file="style.css" diff={unified} />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Diff Block | File | `file` |

## Props (from source)

```ts
type DiffBlockProps = React.ComponentProps<"div"> & { diff: string; file?: React.ReactNode }
```

## Design notes

Figma: Diff Block. Takes a unified diff; removed lines on the destructive tint, added lines on the success tint, signs colored, text stays foreground.

## Dependencies

- npm: none
- registry: `@brax/tokens`, `@brax/code-block`, `@brax/utils`

Source: [registry/brax/components/diff-block.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/components/diff-block.tsx)
