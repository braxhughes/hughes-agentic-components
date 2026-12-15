# Radio (@brax/radio-group)

Use to pick exactly one option from a short visible list. For a compact choice of two to four options use ToggleGroup; for long lists use Select.

## Install

```bash
npx shadcn@latest add @brax/radio-group
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
```

## Usage

Radio:

```tsx
<RadioGroup value="codex"><RadioGroupItem value="codex">Codex implements</RadioGroupItem></RadioGroup>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Radio | Selected | `value match` |
| Radio | Label | `children` |

## Props (from source)

```ts
type RadioGroupItemProps = RadioPrimitive.Root.Props & { children?: React.ReactNode }
```

## Design notes

Figma: Radio. <RadioGroup value="codex"><RadioGroupItem value="codex">Codex implements</RadioGroupItem></RadioGroup>

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/radio-group.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/ui/radio-group.tsx)
