# Alert Dialog (@brax/alert-dialog)

Use for a blocking yes/no confirmation before an action that is hard to undo (merge, delete, publish). One prop call: title, description, confirm label, trigger. For non-blocking content panels use Sheet.

## Install

```bash
npx shadcn@latest add @brax/alert-dialog
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { AlertDialog, AlertDialogRoot, AlertDialogTrigger, AlertDialogClose, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogActions } from "@/components/ui/alert-dialog"
```

## Usage

Dialog:

```tsx
<AlertDialog title="Merge into main?" description="..." confirm="Merge" />
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Dialog | Title | `title` |
| Dialog | Body | `description` |

## Props (from source)

```ts
type AlertDialogProps = AlertDialogPrimitive.Root.Props & {
  trigger?: React.ReactElement
  title: React.ReactNode
  description?: React.ReactNode
  confirm?: string
  cancel?: string
  /** Use "destructive" when confirming deletes or discards something. */
  tone?: "accent" | "destructive"
  onConfirm?: () => void
```

## Design notes

Figma: Dialog. Only for irreversible or blocking decisions. Softest radius (container-xl). Shortcut form: <AlertDialog trigger={<Button>Merge</Button>} title="Merge into main?" description="..." confirm="Merge" onConfirm={merge} /> Or compose the parts (AlertDialogRoot, AlertDialogContent, ...) yourself.

## Rules

- Keep the confirm label a verb that names the action (Merge, Delete).
- Use variant="destructive" on the confirm only for data loss.

## Dependencies

- npm: `@base-ui/react`
- registry: `@brax/tokens`, `@brax/button`, `@brax/utils`

Source: [registry/brax/ui/alert-dialog.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/alert-dialog.tsx)
