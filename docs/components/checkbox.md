# Checkbox (@brax/checkbox)

Use for an on/off choice in a form or list, including the indeterminate state. The label is the children. For a setting that takes effect immediately use Switch.

## Install

```bash
npx shadcn@latest add @brax/checkbox
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Checkbox } from "@/components/ui/checkbox"
```

## Usage

Checkbox:

```tsx
<Checkbox checked={true | false | "indeterminate"}>Run checks</Checkbox>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Checkbox | Checked | `checked: false\|true\|"indeterminate"` |
| Checkbox | Label | `children` |

## Props (from source)

```ts
type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "checked" | "defaultChecked"> & {
  checked?: boolean | "indeterminate"
  defaultChecked?: boolean
  children?: React.ReactNode
}
```

## Design notes

Figma: Checkbox. Checked = false | true | "indeterminate" (Mixed). Label -> children.

## Dependencies

- npm: `@base-ui/react`, `lucide-react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/checkbox.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/checkbox.tsx)
