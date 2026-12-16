# Tabs + Tab (@brax/tabs)

Use to switch between views of the same object without leaving the page. Parts: Tabs, TabsList, TabsTrigger, TabsContent.

## Install

```bash
npx shadcn@latest add @brax/tabs
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
```

## Usage

Tab:

```tsx
<TabsTrigger value="results">Results</TabsTrigger>
```

Tabs:

```tsx
<Tabs value="results"><TabsList>...</TabsList></Tabs>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Tab | State | `runtime (data-state=active, hover)` |
| Tab | Label | `children` |

## Design notes

Figma: Tabs + Tab. The accent indicator slides between tabs (fast duration, standard ease).

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/tabs.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/tabs.tsx)
