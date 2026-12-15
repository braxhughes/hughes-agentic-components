# Avatar (@brax/avatar)

Use to show who did something: a person (initials) or an agent (robot mark), in sm or md size.

## Install

```bash
npx shadcn@latest add @brax/avatar
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Avatar } from "@/components/ui/avatar"
```

## Usage

Avatar:

```tsx
<Avatar kind="agent" size="md" initials="BH" />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Avatar | Kind | `kind: person\|agent` |
| Avatar | Size | `size: sm\|md` |

## Props (from source)

```ts
type AvatarProps = Omit<AvatarPrimitive.Root.Props, "children"> & {
  kind?: "person" | "agent"
  size?: "sm" | "md"
  initials?: string
  src?: string
  /** Agent glyph (defaults to a bot icon). */
  glyph?: React.ReactNode
  alt?: string
}
```

## Design notes

Figma: Avatar. People are circles with initials; agents are squircles with a glyph, so an agent is never mistaken for a person at a glance.

## Rules

- kind="agent" for any AI worker, kind="person" with initials for humans.

## Dependencies

- npm: `@base-ui/react`, `lucide-react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/avatar.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/ui/avatar.tsx)
