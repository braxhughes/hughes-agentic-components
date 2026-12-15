# Card (@brax/card)

Use to group related content on a surface: CardTitle plus CardContent. For a card that asks the user to decide something use DecisionCard.

## Install

```bash
npx shadcn@latest add @brax/card
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
```

## Usage

Card:

```tsx
<Card><CardTitle>Needs you</CardTitle><CardContent>...</CardContent></Card>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Card | Heading | `CardTitle` |
| Card | Body | `CardContent` |

## Design notes

Figma: Card. Heading -> CardTitle, Body -> CardContent. Borders first; the subtle shadow only lifts it.

## Dependencies

- npm: none
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/card.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/ui/card.tsx)
