# Command Palette (@brax/command)

Use for a keyboard command palette (Cmd+K): a searchable list of actions grouped by heading, with shortcuts. Built on cmdk: CommandDialog, CommandInput, CommandList, CommandGroup, CommandItem.

## Install

```bash
npx shadcn@latest add @brax/command
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.0/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator } from "@/components/ui/command"
```

## Usage

Command Palette:

```tsx
<CommandDialog><CommandInput /><CommandList>...</CommandList></CommandDialog>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Command Palette | Query | `input value` |

## Props (from source)

```ts
type CommandDialogProps = DialogPrimitive.Root.Props & {
  title?: string
  footer?: React.ReactNode
  className?: string
  children: React.ReactNode
}
```

## Design notes

Figma: Command Palette. Filtering and keyboard navigation come from cmdk; the dialog from Base UI. <CommandDialog open={open} onOpenChange={setOpen}><CommandInput /><CommandList><CommandGroup heading="Tasks">...</CommandGroup></CommandList></CommandDialog>

## Rules

- Bind Cmd+K to open it and show the shortcut with Kbd.

## Dependencies

- npm: `@base-ui/react`, `cmdk`, `lucide-react`
- registry: `@brax/tokens`, `@brax/kbd`, `@brax/utils`

Source: [registry/brax/ui/command.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.0/registry/brax/ui/command.tsx)
