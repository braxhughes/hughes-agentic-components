# Menu + Menu Item (@brax/dropdown-menu)

Use for a menu of actions on a trigger button: items with icons, shortcuts, separators and a destructive variant.

## Install

```bash
npx shadcn@latest add @brax/dropdown-menu
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.1/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuShortcut, DropdownMenuSeparator, DropdownMenuGroup, DropdownMenuLabel } from "@/components/ui/dropdown-menu"
```

## Usage

Menu Item:

```tsx
<DropdownMenuItem variant="destructive"><Trash2 />Delete<DropdownMenuShortcut>⌫</DropdownMenuShortcut></DropdownMenuItem>
```

Menu:

```tsx
<DropdownMenu><DropdownMenuTrigger /><DropdownMenuContent>...</DropdownMenuContent></DropdownMenu>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Menu Item | State | `variant="destructive" or disabled; hover is runtime` |
| Menu Item | Label | `children` |
| Menu Item | Shortcut | `DropdownMenuShortcut` |
| Menu Item | Icon | `leading icon` |

## Props (from source)

```ts
type DropdownMenuItemProps = MenuPrimitive.Item.Props & { variant?: "default" | "destructive" }
```

## Design notes

Figma: Menu + Menu Item. Destructive items go last, after a separator.

## Rules

- Put destructive items last, after a separator.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/dropdown-menu.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.1/registry/brax/ui/dropdown-menu.tsx)
