# Input (@brax/input)

Use for single-line text entry. Wrap it in Field for the label and error.

## Install

```bash
npx shadcn@latest add @brax/input
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Input } from "@/components/ui/input"
```

## Usage

Input:

```tsx
<Field label="Goal"><Input value={goal} /></Field>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Input | Label | `Field label` |
| Input | Value | `value / placeholder` |
| Input | State | `runtime (focus, aria-invalid, disabled)` |

## Design notes

Figma: Input. Wrap in <Field label="Goal"> for the label and error hint.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/field`, `@brax/utils`

Source: [registry/brax/ui/input.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/ui/input.tsx)
