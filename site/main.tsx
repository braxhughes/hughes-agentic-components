import * as React from "react"
import { createRoot } from "react-dom/client"
import {
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Copy,
  Ellipsis,
  Folder,
  GitBranch,
  Monitor,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Trash2,
} from "lucide-react"

import "./app.css"
import catalog from "./catalog.json"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { Kbd } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"
import { Skeleton } from "@/components/ui/skeleton"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip"
import { Toaster, toast } from "@/components/ui/toast"
import { AlertDialog } from "@/components/ui/alert-dialog"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sidebar, SidebarGroup, SidebarMenu, SidebarMenuButton } from "@/components/ui/sidebar"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Collapsible } from "@/components/ui/collapsible"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Alert } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { StatusBadge, type TaskState } from "@/components/status-badge"
import { TaskRow } from "@/components/task-row"
import { DecisionCard } from "@/components/decision-card"
import { Message } from "@/components/message"
import { Composer } from "@/components/composer"
import { CodeBlock } from "@/components/code-block"
import { DiffBlock } from "@/components/diff-block"
import { Meter } from "@/components/meter"
import { EmptyState } from "@/components/empty-state"

type Item = { name: string; title: string; description: string; category: string; usage: string[] }
const ITEMS = catalog.items as Item[]
const byName = (n: string) => ITEMS.find((i) => i.name === n)

// Modes come from the URL so screenshots can pin them: ?theme=dark&accent=canary&density=compact&motion=fluid&expression=expressive
// ?chrome=0 hides the page chrome (header, navigation, copy controls) and leaves only the component previews.
const params = new URLSearchParams(location.search)
const MODES = ["theme", "accent", "density", "motion", "expression"] as const
type Mode = (typeof MODES)[number]
for (const k of MODES) {
  const v = params.get(k)
  if (v) document.documentElement.setAttribute(`data-${k}`, v)
}
const CHROME = params.get("chrome") !== "0"

const CATEGORIES = [
  { id: "actions", title: "Actions" },
  { id: "forms", title: "Forms" },
  { id: "overlays", title: "Overlays" },
  { id: "feedback", title: "Feedback" },
  { id: "navigation", title: "Navigation" },
  { id: "layout", title: "Layout" },
  { id: "data-display", title: "Data display" },
  { id: "agent-ui", title: "Agent UI" },
]

// ---------- small page helpers ----------

function useCopy() {
  const [copied, setCopied] = React.useState<string | null>(null)
  const copy = React.useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const t = document.createElement("textarea")
      t.value = text
      document.body.append(t)
      t.select()
      document.execCommand("copy")
      t.remove()
    }
    setCopied(text)
    window.setTimeout(() => setCopied((c) => (c === text ? null : c)), 1400)
  }, [])
  return { copied, copy }
}

function CopyLine({ text, label }: { text: string; label: string }) {
  const { copied, copy } = useCopy()
  const done = copied === text
  return (
    <div className="group flex min-w-0 items-center gap-brax-2 rounded-control-lg border-(length:--border-hairline) border-border bg-background py-brax-1 pr-brax-1 pl-brax-3">
      <span aria-hidden className="text-muted-foreground type-code-base select-none">
        $
      </span>
      <code className="min-w-0 flex-1 truncate text-foreground type-code-base">{text}</code>
      <Tooltip content={done ? "Copied" : label}>
        <Button variant="ghost" size="icon" aria-label={label} onClick={() => copy(text)}>
          {done ? <Check /> : <Copy />}
        </Button>
      </Tooltip>
    </div>
  )
}

function Section({ id, title, count, children }: { id: string; title: string; count: number; children: React.ReactNode }) {
  return (
    <section id={id} data-section={title} aria-labelledby={`${id}-title`} className="flex scroll-mt-24 flex-col gap-brax-5">
      <div className="flex items-baseline gap-brax-3">
        <h2 id={`${id}-title`} className="text-foreground type-heading-h2">
          {title}
        </h2>
        {CHROME && <span className="text-muted-foreground type-label-mono">{count} {count === 1 ? "component" : "components"}</span>}
      </div>
      {children}
    </section>
  )
}

/** One component (or a small family) with its name, install command, preview and usage. */
function Demo({
  names,
  children,
  wide = false,
  stage = "default",
}: {
  names: string[]
  children: React.ReactNode
  wide?: boolean
  stage?: "default" | "start"
}) {
  const [showCode, setShowCode] = React.useState(false)
  const items = names.map(byName).filter(Boolean) as Item[]
  const usage = items.flatMap((i) => i.usage)
  const install = `npx shadcn@latest add ${items.map((i) => `@brax/${i.name}`).join(" ")}`
  return (
    <article
      id={`c-${names[0]}`}
      className={`flex scroll-mt-24 flex-col overflow-hidden rounded-container-lg border-(length:--border-hairline) border-border bg-card shadow-brax-subtle ${wide ? "md:col-span-2" : ""}`}
    >
      {names.slice(1).map((n) => (
        <span key={n} id={`c-${n}`} className="block scroll-mt-24" aria-hidden />
      ))}
      {CHROME && (
        <header className="flex flex-col gap-brax-2 border-b-(length:--border-hairline) border-border px-brax-5 pt-brax-4 pb-brax-4">
          <div className="flex flex-wrap items-center gap-brax-2">
            <h3 className="text-foreground type-heading-h3">{items.map((i) => i.title).join(", ")}</h3>
            {items.map((i) => (
              <span key={i.name} className="rounded-full bg-muted px-brax-2 py-brax-half text-muted-foreground type-label-small">
                @brax/{i.name}
              </span>
            ))}
          </div>
          <p className="max-w-[68ch] text-muted-foreground type-body-small">{items[0]?.description}</p>
        </header>
      )}
      <div
        className={`flex flex-1 flex-col gap-brax-4 bg-background p-brax-6 ${stage === "start" ? "items-stretch" : "justify-center"}`}
        style={{ backgroundImage: "radial-gradient(var(--border) var(--space-half), transparent var(--space-half))", backgroundSize: "var(--space-5) var(--space-5)" }}
      >
        {children}
      </div>
      {CHROME && (
        <footer className="flex flex-col gap-brax-3 border-t-(length:--border-hairline) border-border px-brax-5 py-brax-4">
          <div className="flex items-center gap-brax-2">
            <div className="min-w-0 flex-1">
              <CopyLine text={install} label="Copy install command" />
            </div>
            {usage.length > 0 && (
              <Button variant={showCode ? "secondary" : "ghost"} size="sm" icon={<Code2 />} aria-expanded={showCode} onClick={() => setShowCode((v) => !v)}>
                Usage
              </Button>
            )}
          </div>
          {showCode && <CodeBlock file={`${names[0]}.tsx`} code={usage.join("\n\n")} />}
        </footer>
      )}
    </article>
  )
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-brax-5 md:grid-cols-2">{children}</div>
}

function Row({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`flex flex-wrap items-center gap-brax-3 ${className}`}>{children}</div>
}

// ---------- mode controls ----------

function useModes() {
  const [modes, setModes] = React.useState<Record<Mode, string>>(() =>
    Object.fromEntries(MODES.map((k) => [k, document.documentElement.getAttribute(`data-${k}`) ?? ""])) as Record<Mode, string>,
  )
  const set = (k: Mode, v: string) => {
    if (v) document.documentElement.setAttribute(`data-${k}`, v)
    else document.documentElement.removeAttribute(`data-${k}`)
    setModes((m) => ({ ...m, [k]: v }))
  }
  return { modes, set }
}

const ACCENTS = [
  ["orange", "Orange"],
  ["canary", "Canary"],
  ["racing-green", "Racing green"],
  ["baby-blue", "Baby blue"],
] as const

function ModeControls() {
  const { modes, set } = useModes()
  const toggle = (k: Mode, options: [string, string][]) => (
    <div className="flex flex-col gap-brax-2">
      <span className="text-muted-foreground type-label-mono">{k}</span>
      <ToggleGroup value={modes[k] || options[0][0]} onValueChange={(v) => set(k, (v as string) === options[0][0] ? "" : (v as string))}>
        {options.map(([v, l]) => (
          <ToggleGroupItem key={v} value={v}>
            {l}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
  return (
    <div className="flex flex-col gap-brax-5">
      <div className="flex flex-col gap-brax-2">
        <span className="text-muted-foreground type-label-mono">theme</span>
        <ToggleGroup value={modes.theme || "system"} onValueChange={(v) => set("theme", v === "system" ? "" : (v as string))}>
          <ToggleGroupItem value="light" aria-label="Light">
            <Sun />
          </ToggleGroupItem>
          <ToggleGroupItem value="dark" aria-label="Dark">
            <Moon />
          </ToggleGroupItem>
          <ToggleGroupItem value="system" aria-label="System">
            <Monitor />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div className="flex flex-col gap-brax-2">
        <span className="text-muted-foreground type-label-mono">accent</span>
        <div role="radiogroup" aria-label="Accent" className="flex gap-brax-2">
          {ACCENTS.map(([v, l]) => {
            const on = (modes.accent || "orange") === v
            return (
              <Tooltip key={v} content={l}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={l}
                  data-accent={v}
                  onClick={() => set("accent", v === "orange" ? "" : v)}
                  className={`size-7 rounded-full bg-accent transition-transform duration-(--duration-fast) ease-standard outline-offset-2 hover:scale-110 focus-visible:outline-2 focus-visible:outline-ring ${on ? "outline-2 outline-foreground" : ""}`}
                />
              </Tooltip>
            )
          })}
        </div>
      </div>
      {toggle("density", [
        ["comfortable", "Comfortable"],
        ["compact", "Compact"],
      ])}
      {toggle("motion", [
        ["precise", "Precise"],
        ["fluid", "Fluid"],
      ])}
      {toggle("expression", [
        ["tactile", "Tactile"],
        ["expressive", "Expressive"],
      ])}
    </div>
  )
}

// ---------- page chrome ----------

function Logo() {
  return (
    <span aria-hidden className="grid size-8 place-items-center rounded-control-lg bg-accent text-accent-foreground shadow-brax-subtle">
      <svg viewBox="0 0 16 16" className="size-4" fill="currentColor">
        <rect x="2" y="2" width="5" height="12" rx="1.5" />
        <rect x="9" y="2" width="5" height="5" rx="2.5" />
        <rect x="9" y="9" width="5" height="5" rx="1" />
      </svg>
    </span>
  )
}

function SideNav() {
  return (
    <nav aria-label="Components" className="flex flex-col gap-brax-5">
      {CATEGORIES.map((c) => {
        const items = ITEMS.filter((i) => i.category === c.id)
        return (
          <div key={c.id} className="flex flex-col gap-brax-1">
            <a href={`#${c.id}`} className="px-brax-2 text-muted-foreground type-label-mono hover:text-foreground">
              {c.title}
            </a>
            {items.map((i) => (
              <a
                key={i.name}
                href={`#c-${i.name}`}
                className="rounded-control px-brax-2 py-brax-1 text-foreground type-body-small transition-colors duration-(--duration-fast) hover:bg-muted"
              >
                {i.title}
              </a>
            ))}
          </div>
        )
      })}
    </nav>
  )
}

function Hero() {
  return (
    <div className="flex flex-col gap-brax-6 rounded-container-xl border-(length:--border-hairline) border-border bg-card p-brax-5 shadow-brax-raised md:p-brax-7">
      <div className="flex flex-col gap-brax-3">
        <div className="flex flex-wrap items-center gap-brax-2">
          <Badge tone="accent">{catalog.version}</Badge>
          <Badge tone="outline">shadcn registry</Badge>
          <Badge tone="outline">Tailwind v4</Badge>
          <Badge tone="outline">Base UI</Badge>
        </div>
        <h1 className="max-w-[18ch] text-foreground type-display-large">Components for agent and operator apps.</h1>
        <p className="max-w-[60ch] text-muted-foreground type-body-base">
          The Brax Design System as an installable registry. {ITEMS.length} components, one token layer, five live modes. Built so a coding agent can pick a look
          here and install the real thing with one command.
        </p>
      </div>
      <div className="flex flex-col gap-brax-2">
        <span className="text-muted-foreground type-label-mono">Add to any shadcn project</span>
        {catalog.setup.map((line) => (
          <CopyLine key={line} text={line} label="Copy command" />
        ))}
      </div>
      <div className="flex flex-wrap gap-brax-2">
        <Button variant="accent" icon={<ArrowUpRight />} render={<a href={`https://github.com/${catalog.repo}`} target="_blank" rel="noreferrer" />}>
          GitHub
        </Button>
        <Button variant="outline" icon={<Bot />} render={<a href={catalog.llms} target="_blank" rel="noreferrer" />}>
          llms.txt for agents
        </Button>
      </div>
    </div>
  )
}

// ---------- the gallery ----------

const STATES: TaskState[] = ["queued", "working", "checking", "in-review", "needs-you", "done", "failed", "cancelled"]
const count = (id: string) => ITEMS.filter((i) => i.category === id).length

function Previews() {
  const [cmd, setCmd] = React.useState(false)
  const [sheet, setSheet] = React.useState(false)
  const [sending, setSending] = React.useState(false)
  const [mode, setMode] = React.useState("system")

  return (
    <>
      <Section id="actions" title="Actions" count={count("actions")}>
        <Demo names={["button"]}>
          <Row>
            {(["primary", "accent", "secondary", "outline", "ghost", "destructive"] as const).map((v) => (
              <Button key={v} variant={v} icon={<Plus />}>
                {v[0].toUpperCase() + v.slice(1)}
              </Button>
            ))}
            <Button disabled>Disabled</Button>
          </Row>
          <Row>
            {(["primary", "accent", "secondary", "outline", "ghost", "destructive"] as const).map((v) => (
              <Button key={v} variant={v} size="sm">
                {v[0].toUpperCase() + v.slice(1)}
              </Button>
            ))}
            {(["primary", "secondary", "outline", "ghost"] as const).map((v) => (
              <Button key={v} variant={v} size="icon" aria-label="More">
                <Ellipsis />
              </Button>
            ))}
          </Row>
        </Demo>
      </Section>

      <Section id="forms" title="Forms" count={count("forms")}>
        <Grid>
          <Demo names={["field", "input", "textarea"]} wide>
            <div className="grid grid-cols-1 gap-brax-5 md:grid-cols-2">
              <Field label="Goal">
                <Input placeholder="Ship the DRAPT pilot by Sunday" />
              </Field>
              <Field label="Goal" error="Goal can’t be empty.">
                <Input defaultValue="" placeholder="Ship the DRAPT pilot by Sunday" />
              </Field>
              <Field label="Brief">
                <Textarea placeholder="Fix the region picker overflow at an 800pt window width." />
              </Field>
              <Field label="Disabled" disabled>
                <Input placeholder="Not editable" disabled />
              </Field>
            </div>
          </Demo>
          <Demo names={["select"]}>
            <Field label="Worker model">
              <Select defaultValue="gpt-5.6-sol">
                <SelectTrigger />
                <SelectContent>
                  <SelectItem value="gpt-5.6-sol">gpt-5.6-sol</SelectItem>
                  <SelectItem value="opus">claude-opus</SelectItem>
                  <SelectItem value="sonnet">claude-sonnet</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </Demo>
          <Demo names={["toggle-group"]}>
            <ToggleGroup value={mode} onValueChange={(v) => setMode(v as string)}>
              <ToggleGroupItem value="light">
                <Sun />
                Light
              </ToggleGroupItem>
              <ToggleGroupItem value="dark">
                <Moon />
                Dark
              </ToggleGroupItem>
              <ToggleGroupItem value="system">
                <Monitor />
                System
              </ToggleGroupItem>
            </ToggleGroup>
          </Demo>
          <Demo names={["checkbox"]}>
            <div className="flex flex-col gap-brax-3">
              <Checkbox>Run checks before review</Checkbox>
              <Checkbox defaultChecked>Run checks before review</Checkbox>
              <Checkbox checked="indeterminate">Mixed</Checkbox>
              <Checkbox disabled>Disabled</Checkbox>
            </div>
          </Demo>
          <Demo names={["switch"]}>
            <div className="flex flex-col gap-brax-3">
              <Switch>Allow paid usage</Switch>
              <Switch defaultChecked>Allow paid usage</Switch>
              <Switch disabled>Disabled</Switch>
            </div>
          </Demo>
          <Demo names={["radio-group"]}>
            <RadioGroup defaultValue="codex">
              <RadioGroupItem value="codex">Codex implements, Claude reviews</RadioGroupItem>
              <RadioGroupItem value="claude">Claude implements, Codex reviews</RadioGroupItem>
              <RadioGroupItem value="off" disabled>
                Disabled
              </RadioGroupItem>
            </RadioGroup>
          </Demo>
          <Demo names={["slider"]}>
            <Slider label="Max workers" defaultValue={2} min={1} max={3} />
          </Demo>
        </Grid>
      </Section>

      <Section id="overlays" title="Overlays" count={count("overlays")}>
        <Grid>
          <Demo names={["dropdown-menu"]}>
            <Row>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="outline" />}>Open menu</DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <Copy />
                    Copy branch name<DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <RotateCcw />
                    Retry attempt
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled>
                    <GitBranch />
                    Merge (blocked)
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    <Trash2 />
                    Delete worktree
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </Row>
          </Demo>
          <Demo names={["tooltip"]}>
            <Row>
              <Tooltip content="Copy SHA" shortcut="⌘⇧C">
                <Button variant="secondary">Hover for tooltip</Button>
              </Tooltip>
            </Row>
          </Demo>
          <Demo names={["toast"]}>
            <Row>
              <Button variant="secondary" onClick={() => toast({ tone: "success", title: "Draft saved", body: "Your brief is saved locally." })}>
                Show toast
              </Button>
              <Button variant="secondary" onClick={() => toast({ tone: "error", title: "Worker crashed", body: "Attempt #2 exited with code 1." })}>
                Error toast
              </Button>
            </Row>
          </Demo>
          <Demo names={["alert-dialog"]}>
            <Row>
              <AlertDialog
                trigger={<Button variant="accent">Merge…</Button>}
                title="Merge ade/region-picker into main?"
                description="Checks passed on a566e7e and the reviewer approved. This can’t be undone from here."
                confirm="Merge"
              />
            </Row>
          </Demo>
          <Demo names={["command"]}>
            <Row>
              <Button variant="outline" onClick={() => setCmd(true)}>
                Command palette <Kbd>⌘K</Kbd>
              </Button>
            </Row>
          </Demo>
          <Demo names={["sheet"]}>
            <Row>
              <Button variant="outline" onClick={() => setSheet(true)}>
                Open sheet
              </Button>
            </Row>
          </Demo>
        </Grid>
        <CommandDialog open={cmd} onOpenChange={setCmd}>
          <CommandInput placeholder="Type a command" />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup heading="Tasks">
              <CommandItem>
                <RotateCcw />
                Retry attempt<CommandShortcut>⌘R</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <Copy />
                Copy branch name
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Navigate">
              <CommandItem>
                <Folder />
                Projects
              </CommandItem>
              <CommandItem>
                <Bot />
                Manager
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
        <Sheet open={sheet} onOpenChange={setSheet}>
          <SheetContent title="Inspect">
            <div className="rounded-container bg-muted p-brax-4 text-muted-foreground type-body-small">Content slot: terminals, worktrees, logs</div>
          </SheetContent>
        </Sheet>
      </Section>

      <Section id="feedback" title="Feedback" count={count("feedback")}>
        <Grid>
          <Demo names={["alert"]} wide>
            <div className="flex flex-col gap-brax-3">
              <Alert tone="info" title="Heads up" action={<Button size="sm" variant="outline">Pin</Button>}>
                Codex 0.159 is installed next to the pinned 0.158.
              </Alert>
              <Alert tone="success" title="Checks passed">653 of 653 tests passed on a566e7e.</Alert>
              <Alert tone="warning" title="Quota at 80%">Paid usage starts at 100%.</Alert>
              <Alert tone="error" title="Blocked: auth failed" action={<Button size="sm" variant="outline">Retry</Button>}>
                The worker could not sign in to GitHub. Re-run gh auth login, then retry.
              </Alert>
            </div>
          </Demo>
          <Demo names={["progress"]}>
            <Progress label="Checks" value={50} />
            <Progress label="Checks" value={100} />
          </Demo>
          <Demo names={["spinner"]}>
            <Row className="gap-brax-5">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
            </Row>
          </Demo>
          <Demo names={["skeleton"]}>
            <Row className="gap-brax-5">
              <Skeleton shape="line" />
              <Skeleton shape="circle" />
            </Row>
            <Skeleton shape="block" />
          </Demo>
          <Demo names={["empty-state"]}>
            <EmptyState icon={<GitBranch />} title="No tasks yet" action={<Button variant="accent">Write a goal</Button>}>
              Message the manager with a goal. It will split the work and start workers.
            </EmptyState>
          </Demo>
        </Grid>
      </Section>

      <Section id="navigation" title="Navigation" count={count("navigation")}>
        <Grid>
          <Demo names={["tabs"]} wide>
            <Tabs defaultValue="results">
              <TabsList>
                <TabsTrigger value="conversation">Conversation</TabsTrigger>
                <TabsTrigger value="tasks">Tasks</TabsTrigger>
                <TabsTrigger value="results">Results</TabsTrigger>
                <TabsTrigger value="inspect">Inspect</TabsTrigger>
              </TabsList>
              <TabsContent value="results" className="text-muted-foreground type-body-small">
                Results panel
              </TabsContent>
            </Tabs>
          </Demo>
          <Demo names={["sidebar"]}>
            <Sidebar className="h-auto rounded-container border-(length:--border-hairline) border-border">
              <SidebarGroup label="Projects">
                <SidebarMenu>
                  <SidebarMenuButton isActive icon={<Folder />} count={3}>
                    ade-spike
                  </SidebarMenuButton>
                  <SidebarMenuButton icon={<Folder />} count={1}>
                    drapt
                  </SidebarMenuButton>
                  <SidebarMenuButton icon={<Folder />}>sameframe</SidebarMenuButton>
                </SidebarMenu>
              </SidebarGroup>
            </Sidebar>
          </Demo>
          <Demo names={["breadcrumb"]}>
            <Breadcrumb items={["Projects", "ade-spike", "ui/foundation"]} />
          </Demo>
        </Grid>
      </Section>

      <Section id="layout" title="Layout" count={count("layout")}>
        <Grid>
          <Demo names={["card"]}>
            <Card>
              <CardTitle>Needs you</CardTitle>
              <CardContent>The worker wants to run a check outside the allowlist. Review the evidence and decide.</CardContent>
            </Card>
          </Demo>
          <Demo names={["collapsible"]}>
            <Collapsible title="Inspect" meta="events · worktrees · logs" defaultOpen>
              <div>12:41:07 task.transition working → checking</div>
              <div>12:41:09 check.start bun test (a566e7e)</div>
              <div>12:43:52 check.pass 653 / 653</div>
            </Collapsible>
          </Demo>
        </Grid>
      </Section>

      <Section id="data-display" title="Data display" count={count("data-display")}>
        <Grid>
          <Demo names={["badge"]}>
            <Row>
              {(["neutral", "accent", "success", "warning", "destructive", "info", "outline"] as const).map((t) => (
                <Badge key={t} tone={t}>
                  {t}
                </Badge>
              ))}
            </Row>
          </Demo>
          <Demo names={["avatar", "kbd"]}>
            <Row>
              <Avatar kind="person" size="sm" initials="BH" />
              <Avatar kind="person" size="md" initials="BH" />
              <Avatar kind="agent" size="sm" />
              <Avatar kind="agent" size="md" />
              <Kbd>⌘K</Kbd>
              <Kbd>⇧⏎</Kbd>
            </Row>
          </Demo>
          <Demo names={["meter"]}>
            <Meter label="Quota" level={2} />
            <Meter label="Quota" level={8} />
            <Meter label="Quota" level={10} />
          </Demo>
          <Demo names={["table"]} wide>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Attempt</TableHead>
                  <TableHead>Worker</TableHead>
                  <TableHead>State</TableHead>
                  <TableHead>SHA</TableHead>
                  <TableHead>Checks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell mono>#1</TableCell>
                  <TableCell>codex · A</TableCell>
                  <TableCell>failed</TableCell>
                  <TableCell mono>19ac2d4</TableCell>
                  <TableCell mono>5 / 7</TableCell>
                </TableRow>
                <TableRow data-state="selected">
                  <TableCell mono>#2</TableCell>
                  <TableCell>codex · B</TableCell>
                  <TableCell>in review</TableCell>
                  <TableCell mono>a566e7e</TableCell>
                  <TableCell mono>7 / 7</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell mono>#3</TableCell>
                  <TableCell>claude · A</TableCell>
                  <TableCell>queued</TableCell>
                  <TableCell mono>—</TableCell>
                  <TableCell mono>0 / 7</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Demo>
        </Grid>
      </Section>

      <Section id="agent-ui" title="Agent UI" count={count("agent-ui")}>
        <Grid>
          <Demo names={["status-badge"]} wide>
            <Row>
              {STATES.map((s) => (
                <StatusBadge key={s} state={s} />
              ))}
            </Row>
          </Demo>
          <Demo names={["task-row"]} wide stage="start">
            <div className="flex flex-col gap-brax-2">
              <TaskRow title="Fix region picker overflow at 800pt" meta="ade/region-picker · codex worker · a566e7e" state="working" onClick={() => {}} />
              <TaskRow title="Bundle Geist and Inter locally" meta="ui/foundation · claude worker · 2c41f0b" state="in-review" selected onClick={() => {}} />
              <TaskRow title="Pin Codex to 0.158" meta="chore/pin · 91be0aa" state="done" />
            </div>
          </Demo>
          <Demo names={["decision-card"]} stage="start">
            <DecisionCard
              meta="worker B · 2m ago"
              title="Allow a check outside the allowlist?"
              what="The worker wants to run the DRAPT test suite, which is not on the allowlist for this project."
              evidence={["▸ ./scripts/test.sh", "  cwd  worktrees/ade-region-picker", "  rev  a566e7e (clean)"]}
              options={[
                { label: "Allow once", detail: "Run it for this attempt only." },
                { label: "Add to allowlist", detail: "Allow it for every future attempt." },
                { label: "Deny", detail: "The worker continues without it." },
              ]}
              recommended={0}
              confirmLabel="Allow once"
            />
          </Demo>
          <Demo names={["message", "composer"]} stage="start">
            <div className="flex flex-col gap-brax-2">
              <Message role="you">Ship the region picker fix today. Codex implements, Claude reviews.</Message>
              <Message role="manager">Split into two tasks. Worker B is on the overflow fix; checks run before review.</Message>
              <Message role="system">12:41 · worker B started on ade/region-picker</Message>
            </div>
            <Composer
              sending={sending}
              onSend={() => {
                setSending(true)
                setTimeout(() => setSending(false), 1200)
              }}
            />
          </Demo>
          <Demo names={["code-block"]} stage="start">
            <CodeBlock
              file="app/src/renderer/globals.css"
              code={`:root {\n  --background: var(--gray-50);\n  --accent: var(--accent-fill-light);\n  --radius-control: 6px;\n}`}
            />
          </Demo>
          <Demo names={["diff-block"]} stage="start">
            <DiffBlock
              file="app/src/renderer/style.css"
              diff={` #composer { display: flex; }\n-#composer { gap: 6px; }\n+#composer { gap: var(--space-2); }\n+#composer { border-radius: var(--radius-container-lg); }\n .muted { color: var(--muted-foreground); }`}
            />
          </Demo>
        </Grid>
      </Section>
    </>
  )
}

function Gallery() {
  if (!CHROME) {
    return (
      <TooltipProvider>
        <main className="mx-auto flex max-w-[1100px] flex-col gap-brax-7 px-brax-6 py-brax-6">
          <Previews />
        </main>
        <Toaster />
      </TooltipProvider>
    )
  }
  return (
    <TooltipProvider>
      <header className="sticky top-[env(safe-area-inset-top,0px)] z-40 border-b-(length:--border-hairline) border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center gap-brax-3 px-brax-5 py-brax-3">
          <Logo />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-foreground type-label-base">Hughes Agentic Components</span>
            <span className="truncate text-muted-foreground type-label-small">Brax Design System · {catalog.version}</span>
          </div>
          <div className="flex-1" />
          <Button variant="ghost" size="sm" icon={<Bot />} render={<a href={catalog.llms} target="_blank" rel="noreferrer" />}>
            <span className="hidden sm:inline">llms.txt</span>
          </Button>
          <Button variant="outline" size="sm" icon={<ArrowUpRight />} render={<a href={`https://github.com/${catalog.repo}`} target="_blank" rel="noreferrer" />}>
            GitHub
          </Button>
        </div>
      </header>
      <div className="mx-auto flex max-w-[1320px] gap-brax-7 px-brax-5 py-brax-6">
        <aside className="sticky top-20 hidden max-h-[calc(100dvh-6rem)] w-60 shrink-0 flex-col gap-brax-6 overflow-y-auto pb-brax-6 lg:flex">
          <div className="rounded-container-lg border-(length:--border-hairline) border-border bg-card p-brax-4">
            <ModeControls />
          </div>
          <SideNav />
        </aside>
        <main className="flex min-w-0 flex-1 flex-col gap-brax-8">
          <Hero />
          <div className="rounded-container-lg border-(length:--border-hairline) border-border bg-card p-brax-4 lg:hidden">
            <ModeControls />
          </div>
          <Previews />
          <footer className="flex flex-col gap-brax-2 border-t-(length:--border-hairline) border-border pt-brax-5 text-muted-foreground type-body-small">
            <span>
              Figma is the source of truth. Tokens and components are generated and checked in CI on every change. Pin a release tag in your project.
            </span>
          </footer>
        </main>
      </div>
      <Toaster />
    </TooltipProvider>
  )
}

createRoot(document.getElementById("root")!).render(<Gallery />)
