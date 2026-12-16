# Sidebar Item (@brax/sidebar)

Use for the app's left navigation: groups with a label and menu buttons that show an icon, an active state and an optional count.

## Install

```bash
npx shadcn@latest add @brax/sidebar
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Sidebar, SidebarGroup, SidebarMenu, SidebarMenuButton } from "@/components/ui/sidebar"
```

## Usage

Sidebar Item:

```tsx
<SidebarMenuButton isActive icon={<Folder />} count={3}>ade-spike</SidebarMenuButton>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Sidebar Item | State | `isActive (hover runtime)` |
| Sidebar Item | Label | `children` |
| Sidebar Item | Count + Show count | `count` |
| Sidebar Item | Icon | `icon` |

## Props (from source)

```ts
type SidebarMenuButtonProps = useRender.ComponentProps<"button"> & {
  isActive?: boolean
  icon?: React.ReactNode
  count?: React.ReactNode
}
```

## Design notes

Figma: Sidebar Item. A light sidebar: Sidebar > SidebarGroup > SidebarMenu > SidebarMenuButton.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/sidebar.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/sidebar.tsx)
