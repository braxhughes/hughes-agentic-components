# Textarea (@brax/textarea)

Use for multi-line text entry such as a brief or a comment. Wrap it in Field.

## Install

```bash
npx shadcn@latest add @brax/textarea
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Textarea } from "@/components/ui/textarea"
```

## Usage

Textarea:

```tsx
<Field label="Brief"><Textarea /></Field>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Textarea | Label | `Field label` |
| Textarea | Value | `value` |

## Design notes

Figma: Textarea. Wrap in <Field label="Brief">.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/field`, `@brax/utils`

Source: [registry/brax/ui/textarea.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/ui/textarea.tsx)
