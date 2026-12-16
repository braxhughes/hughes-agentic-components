# Toast (@brax/toast)

Use for a short, non-blocking notice after an action: call toast({ tone, title, body }) and render <Toaster /> once at the app root. Tones neutral, success, error, warning.

## Install

```bash
npx shadcn@latest add @brax/toast
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Toaster, toast } from "@/components/ui/toast"
```

## Usage

Toast:

```tsx
toast({ tone: "error", title: "Worker crashed", body: "..." })
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Toast | Tone | `tone: neutral\|success\|error\|warning` |
| Toast | Title | `title` |
| Toast | Body | `body` |

## Design notes

Figma: Toast. Transient; use Alert for persistent, in-page messages. Mount <Toaster /> once, then call toast({ tone: "error", title: "Worker crashed", body: "..." }) anywhere.

## Rules

- Render <Toaster /> once near the root.
- Keep the title under six words.

## Dependencies

- npm: `@base-ui/react`, `lucide-react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/toast.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/toast.tsx)
