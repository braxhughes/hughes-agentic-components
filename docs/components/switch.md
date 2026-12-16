# Switch (@brax/switch)

Use for a setting that takes effect as soon as it is flipped. For a choice submitted with a form use Checkbox.

## Install

```bash
npx shadcn@latest add @brax/switch
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.1/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Switch } from "@/components/ui/switch"
```

## Usage

Switch:

```tsx
<Switch checked={on}>Allow paid usage</Switch>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Switch | On | `checked` |
| Switch | Label | `children` |

## Props (from source)

```ts
type SwitchProps = SwitchPrimitive.Root.Props & { children?: React.ReactNode }
```

## Design notes

Figma: Switch. On -> checked. Label -> children. Thumb travel uses the fast duration and the standard ease of the active Motion mode.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/switch.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.1/registry/brax/ui/switch.tsx)
