---
name: brax-ui
description: Use for any UI work in a project that installs components from the @brax shadcn registry (Hughes Agentic Components / Brax Design System). Covers picking a component, installing it, styling with Brax tokens and switching modes.
---

# Brax UI

This project uses the Brax Design System from the @brax shadcn registry (v1.4.2). Components are installed into the project as source; tokens live in the project's main CSS file.

## Before you write UI

1. Check what is already installed: `components/ui/` and `components/`.
2. Pick from the list below. Read a component's doc before using it for the first time (URL pattern below).
3. Install what is missing: `npx shadcn@latest add @brax/<name>` (add several at once). If the CLI says the namespace is unknown, run:
   `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`

## Rules

- Install components with the shadcn CLI. Do not copy code from the gallery or rewrite a component that exists here.
- Style only with Brax token classes: bg-accent, text-muted-foreground, p-brax-4, gap-brax-3, rounded-control-lg, rounded-container, type-body-small, type-label-mono, shadow-brax-overlay, duration-(--duration-fast), ease-standard. No raw hex, px spacing or ms durations.
- Pick a variant or tone instead of overriding colors. Button: primary, accent, secondary, outline, ghost, destructive. Badge and Alert: tone.
- One primary or accent action per view.
- Wrap Input, Textarea and Select in Field for the label and error.
- Switch modes with data-theme, data-accent, data-density, data-motion and data-expression on <html> or any element. Do not hand-write dark styles; the tokens already change.
- Mount <Toaster /> and <TooltipProvider> once near the app root.
- Icons: lucide-react at the default stroke width.
- If no component fits, compose existing ones and tokens, or ask. Do not invent new variants.

## Components

| Name | Use for |
|---|---|
| @brax/alert-dialog | Use for a blocking yes/no confirmation before an action that is hard to undo (merge, delete, publish). One prop call: title, description, confirm label, trigger. For non-blocking content panels use Sheet. |
| @brax/alert | Use for an inline message inside a page or panel: info, success, warning or error, with an optional action button. For a short-lived notice use toast(); for a page-level empty view use EmptyState. |
| @brax/avatar | Use to show who did something: a person (initials) or an agent (robot mark), in sm or md size. |
| @brax/badge | Use for a short label or count with a tone (neutral, accent, success, warning, destructive, info, outline). For task lifecycle states use StatusBadge instead. |
| @brax/breadcrumb | Use to show where the current view sits in a hierarchy, from an array of labels. The last item is the current page. |
| @brax/button | Use for every clickable action. Variants primary, accent, secondary, outline, ghost, destructive; sizes md, sm and icon; optional leading icon prop. Built on Base UI Button. |
| @brax/card | Use to group related content on a surface: CardTitle plus CardContent. For a card that asks the user to decide something use DecisionCard. |
| @brax/checkbox | Use for an on/off choice in a form or list, including the indeterminate state. The label is the children. For a setting that takes effect immediately use Switch. |
| @brax/collapsible | Use for a disclosure section with a title and meta line that opens to show details such as logs or events. |
| @brax/command | Use for a keyboard command palette (Cmd+K): a searchable list of actions grouped by heading, with shortcuts. Built on cmdk: CommandDialog, CommandInput, CommandList, CommandGroup, CommandItem. |
| @brax/dropdown-menu | Use for a menu of actions on a trigger button: items with icons, shortcuts, separators and a destructive variant. |
| @brax/field | Use to wrap any form control with a label, description and error message so they are linked for accessibility. Input, Textarea and Select expect to sit inside a Field. |
| @brax/input | Use for single-line text entry. Wrap it in Field for the label and error. |
| @brax/kbd | Use to show a keyboard key or shortcut such as Cmd+K inline in text, menus or buttons. |
| @brax/progress | Use for a determinate progress bar from 0 to 100 with a label, such as checks passed. For an unknown duration use Spinner; for a quota level use Meter. |
| @brax/radio-group | Use to pick exactly one option from a short visible list. For a compact choice of two to four options use ToggleGroup; for long lists use Select. |
| @brax/select | Use to pick one option from a list that is too long to show inline. Wrap in Field. Parts: Select, SelectTrigger, SelectContent, SelectItem. |
| @brax/sheet | Use for a side panel that slides over the page for inspecting or editing without leaving the view. Not for confirmations; use AlertDialog. |
| @brax/sidebar | Use for the app's left navigation: groups with a label and menu buttons that show an icon, an active state and an optional count. |
| @brax/skeleton | Use as a loading placeholder in the shape of the content that is coming: line, block or circle. |
| @brax/slider | Use to pick a number in a small range with a label and live value, such as max workers. |
| @brax/spinner | Use for a short wait of unknown length, in sm, md or lg. Prefer Skeleton when the layout of the coming content is known. |
| @brax/switch | Use for a setting that takes effect as soon as it is flipped. For a choice submitted with a form use Checkbox. |
| @brax/table | Use for rows of structured data with a header. TableCell has a mono option for IDs, SHAs and numbers; rows support data-state="selected". |
| @brax/tabs | Use to switch between views of the same object without leaving the page. Parts: Tabs, TabsList, TabsTrigger, TabsContent. |
| @brax/textarea | Use for multi-line text entry such as a brief or a comment. Wrap it in Field. |
| @brax/toast | Use for a short, non-blocking notice after an action: call toast({ tone, title, body }) and render <Toaster /> once at the app root. Tones neutral, success, error, warning. |
| @brax/toggle-group | Use as a segmented control: a compact choice between two to four options, such as Light / Dark / System. |
| @brax/tooltip | Use to label an icon-only control or show its shortcut on hover and focus. Wrap the app in TooltipProvider. Not for essential information. |
| @brax/code-block | Use to show a file or snippet: filename header, numbered lines and a copy button, in Geist Mono. No syntax colors by design. |
| @brax/composer | Use for the chat input where a person messages an agent. Grows to 8 lines then scrolls; Enter sends, Shift+Enter adds a line; has a sending state. |
| @brax/decision-card | Use when an agent needs a human decision: what is being asked, the evidence, two to four options with one recommended, and a confirm button. |
| @brax/diff-block | Use to show a unified diff with added and removed lines colored and a filename header. |
| @brax/empty-state | Use when a view has no content yet: icon, title, one line of guidance and one action. |
| @brax/message | Use for one chat message from you, the manager agent or the system. Plain text only. |
| @brax/meter | Use to show a level out of 10 as segments, such as quota or load. Segments fill with the accent color and turn warning when full. |
| @brax/status-badge | Use for the lifecycle state of a task or agent run: queued, working, checking, in-review, needs-you, done, failed, cancelled. |
| @brax/task-row | Use for one task in a list: title, meta line (branch, worker, SHA) and a StatusBadge, with selected and hover states. |

Docs: https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/docs/components/<name>.md. Full index: https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/llms.txt

## Done means

- The project typechecks and builds.
- No raw hex colors, px spacing or ms durations were added.
- You looked at the result in light and dark.
