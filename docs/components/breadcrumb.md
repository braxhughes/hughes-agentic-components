# Breadcrumb (@brax/breadcrumb)

Use to show where the current view sits in a hierarchy, from an array of labels. The last item is the current page.

## Install

```bash
npx shadcn@latest add @brax/breadcrumb
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Breadcrumb } from "@/components/ui/breadcrumb"
```

## Usage

Breadcrumb:

```tsx
<Breadcrumb items={["Projects","ade-spike","ui/foundation"]} />
```

## Props (from source)

```ts
type BreadcrumbProps = React.ComponentProps<"nav"> & { items: Crumb[] }
```

## Design notes

Figma: Breadcrumb. The last crumb is the current page (foreground, Label/Base).

## Dependencies

- npm: `lucide-react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/breadcrumb.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/breadcrumb.tsx)
