# Message (@brax/message)

Use for one chat message from you, the manager agent or the system. Plain text only.

## Install

```bash
npx shadcn@latest add @brax/message
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Message } from "@/components/message"
```

## Usage

Message:

```tsx
<Message role="manager">{text}</Message>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Message | Role | `role: you\|manager\|system` |
| Message | Body | `children (plain text only)` |

## Props (from source)

```ts
type MessageProps = Omit<React.ComponentProps<"div">, "role"> & {
  role: "you" | "manager" | "system"
  /** Override the role label (e.g. a worker name). */
  name?: string
  children: React.ReactNode
}
```

## Design notes

Figma: Message. Chat is a transcript, not bubbles: You block, Manager with a mono label, System as an event line. Agent text renders as plain text (no HTML, no markdown injection).

## Dependencies

- npm: `lucide-react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/components/message.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/components/message.tsx)
