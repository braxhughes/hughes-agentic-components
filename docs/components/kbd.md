# Kbd (@brax/kbd)

Use to show a keyboard key or shortcut such as Cmd+K inline in text, menus or buttons.

## Install

```bash
npx shadcn@latest add @brax/kbd
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.1/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Kbd } from "@/components/ui/kbd"
```

## Usage

Kbd:

```tsx
<Kbd>⌘K</Kbd>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Kbd | Key | `children` |

## Design notes

Figma: Kbd. Key -> children.

## Dependencies

- npm: none
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/kbd.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.1/registry/brax/ui/kbd.tsx)
