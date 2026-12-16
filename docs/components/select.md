# Select (@brax/select)

Use to pick one option from a list that is too long to show inline. Wrap in Field. Parts: Select, SelectTrigger, SelectContent, SelectItem.

## Install

```bash
npx shadcn@latest add @brax/select
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.1/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Select, SelectTrigger, SelectContent, SelectItem, SelectGroup, SelectLabel, SelectSeparator } from "@/components/ui/select"
```

## Usage

Select:

```tsx
<Field label="Worker model"><Select value={model} onValueChange={setModel}><SelectTrigger /><SelectContent><SelectItem value="opus">claude-opus</SelectItem></SelectContent></Select></Field>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Select | Label | `Field label` |
| Select | Value | `value` |
| Select | State | `runtime (open, focus, disabled)` |

## Design notes

Figma: Select. <Field label="Worker model"><Select ...><SelectTrigger /><SelectContent>...</SelectContent></Select></Field>

## Dependencies

- npm: `@base-ui/react`, `lucide-react`
- registry: `@brax/tokens`, `@brax/field`, `@brax/utils`

Source: [registry/brax/ui/select.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.1/registry/brax/ui/select.tsx)
