# Composer (@brax/composer)

Use for the chat input where a person messages an agent. Grows to 8 lines then scrolls; Enter sends, Shift+Enter adds a line; has a sending state.

## Install

```bash
npx shadcn@latest add @brax/composer
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Composer } from "@/components/composer"
```

## Usage

Composer:

```tsx
<Composer onSend={send} sending={false} />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Composer | State | `focus runtime; sending prop` |

## Props (from source)

```ts
type ComposerProps = Omit<React.ComponentProps<"textarea">, "onSubmit"> & {
  onSend: (text: string) => void
```

## Design notes

Figma: Composer. Grows to 8 lines, then scrolls. Enter sends, Shift+Enter adds a line. Sending shows a spinner and disables the button.

## Dependencies

- npm: `lucide-react`
- registry: `@brax/tokens`, `@brax/button`, `@brax/utils`

Source: [registry/brax/components/composer.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/components/composer.tsx)
