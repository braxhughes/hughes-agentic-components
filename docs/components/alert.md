# Alert (@brax/alert)

Use for an inline message inside a page or panel: info, success, warning or error, with an optional action button. For a short-lived notice use toast(); for a page-level empty view use EmptyState.

## Install

```bash
npx shadcn@latest add @brax/alert
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Alert, alertVariants } from "@/components/ui/alert"
```

## Usage

Alert:

```tsx
<Alert tone="error" title="Blocked: auth failed" action={<Button size="sm" variant="outline">Retry</Button>}>...</Alert>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Alert | Tone | `tone: info\|success\|warning\|error` |
| Alert | Title | `title` |
| Alert | Body | `children` |
| Alert | Show action | `action` |

## Props (from source)

```ts
type AlertProps = Omit<React.ComponentProps<"div">, "title"> &
  VariantProps<typeof alertVariants> & {
    title?: React.ReactNode
    action?: React.ReactNode
  }
```

## Design notes

Figma: Alert. Inline and persistent (unlike Toast). Error is the Blocked state: say what happened and what to do, with one action. Text stays foreground; the tone shows on the icon, the left bar and the tint.

## Rules

- tone is info|success|warning|error.
- Put a retry or fix action in the action prop, not in the body text.

## Dependencies

- npm: `class-variance-authority`, `lucide-react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/alert.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/alert.tsx)
