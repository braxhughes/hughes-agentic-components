# Code Block (@brax/code-block)

Use to show a file or snippet: filename header, numbered lines and a copy button, in Geist Mono. No syntax colors by design.

## Install

```bash
npx shadcn@latest add @brax/code-block
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { CodeBlock, BlockHeader } from "@/components/code-block"
```

## Usage

Code Block:

```tsx
<CodeBlock file="globals.css" code={src} />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Code Block | File | `file` |

## Props (from source)

```ts
type CodeBlockProps = React.ComponentProps<"div"> & { code: string; file?: React.ReactNode; lineNumbers?: boolean }
```

## Design notes

Figma: Code Block. File header in mono caps, numbered lines, copy button. No syntax colors: the system keeps code calm; highlight in the app if a screen truly needs it.

## Dependencies

- npm: `lucide-react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/components/code-block.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/components/code-block.tsx)
