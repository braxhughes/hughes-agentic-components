# Field (@brax/field)

Use to wrap any form control with a label, description and error message so they are linked for accessibility. Input, Textarea and Select expect to sit inside a Field.

## Install

```bash
npx shadcn@latest add @brax/field
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.1/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Field, FieldLabel, FieldDescription, FieldError, fieldControl } from "@/components/ui/field"
```

## Props (from source)

```ts
type FieldProps = Omit<FieldPrimitive.Root.Props, "children"> & {
  label?: React.ReactNode
  /** Helper text under the control. */
  description?: React.ReactNode
  /** Error text. Marks the field invalid when set. */
  error?: React.ReactNode
  children: React.ReactNode
}
```

## Design notes

Label + control + hint, used by Input, Textarea, Select and Slider (Figma: the Label text layer). Errors always get a text hint, never just a red border.

## Rules

- Pass the error string to error; the control is marked invalid automatically.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/field.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.1/registry/brax/ui/field.tsx)
