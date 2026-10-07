import * as React from "react"
import { createRoot } from "react-dom/client"
import { Bot, Copy, Ellipsis, Folder, GitBranch, Monitor, Moon, Plus, RotateCcw, Sun, Trash2 } from "lucide-react"

import "./app.css"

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

// Modes come from the URL so screenshots can pin them: ?theme=dark&accent=canary&density=compact&motion=fluid&expression=expressive
const params = new URLSearchParams(location.search)
for (const k of ["theme", "accent", "density", "motion", "expression"]) {
  const v = params.get(k)
  if (v) document.documentElement.setAttribute(`data-${k}`, v)
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section data-section={title} className="flex flex-col gap-brax-4 border-t-(length:--border-hairline) border-border pt-brax-5">
      <h2 className="text-foreground type-heading-h2">{title}</h2>
      {children}
    </section>
  )
}

function Row({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`flex flex-wrap items-center gap-brax-3 ${className}`}>{children}</div>
}

const STATES: TaskState[] = ["queued", "working", "checking", "in-review", "needs-you", "done", "failed", "cancelled"]

function ModeBar() {
  const set = (k: string, v: string) => {
    if (v) document.documentElement.setAttribute(`data-${k}`, v)
    else document.documentElement.removeAttribute(`data-${k}`)
  }
  const opt = (k: string, values: string[]) => (
    <label className="flex items-center gap-brax-2 text-muted-foreground type-label-mono">
      {k}
      <select
        defaultValue={params.get(k) ?? ""}
        onChange={(e) => set(k, e.target.value)}
        className="rounded-control border-(length:--border-hairline) border-input bg-card px-brax-2 py-brax-1 text-foreground type-body-small"
      >
        <option value="">default</option>
        {values.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  )
  return (
    <div className="sticky top-[env(safe-area-inset-top,0px)] z-40 flex flex-wrap items-center gap-brax-4 border-b-(length:--border-hairline) border-border bg-background/90 px-brax-6 py-brax-3 backdrop-blur">
      <span className="text-foreground type-heading-h3">Brax Design System</span>
      {opt("theme", ["light", "dark"])}
      {opt("accent", ["orange", "canary", "racing-green", "baby-blue"])}
      {opt("density", ["comfortable", "compact"])}
      {opt("motion", ["precise", "fluid"])}
      {opt("expression", ["tactile", "expressive"])}
    </div>
  )
}

function Gallery() {
  const [cmd, setCmd] = React.useState(false)
  const [sheet, setSheet] = React.useState(false)
  const [sending, setSending] = React.useState(false)
  const [mode, setMode] = React.useState("system")
  return (
    <TooltipProvider>
      {params.get("chrome") !== "0" && <ModeBar />}
      <main className="mx-auto flex max-w-[1100px] flex-col gap-brax-7 px-brax-6 py-brax-6">
        <Section title="Buttons">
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
        </Section>

        <Section title="Badges & Status">
          <Row>
            {STATES.map((s) => (
              <StatusBadge key={s} state={s} />
            ))}
          </Row>
          <Row>
            {(["neutral", "accent", "success", "warning", "destructive", "info", "outline"] as const).map((t) => (
              <Badge key={t} tone={t}>
                {t}
              </Badge>
            ))}
          </Row>
          <Row>
            <Avatar kind="person" size="sm" initials="BH" />
            <Avatar kind="person" size="md" initials="BH" />
            <Avatar kind="agent" size="sm" />
            <Avatar kind="agent" size="md" />
            <Kbd>⌘K</Kbd>
            <Kbd>⇧⏎</Kbd>
          </Row>
        </Section>

        <Section title="Form Controls">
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
            <Field label="Disabled" disabled>
              <Input placeholder="Not editable" disabled />
            </Field>
          </div>
          <Row className="gap-brax-6">
            <Checkbox>Run checks before review</Checkbox>
            <Checkbox defaultChecked>Run checks before review</Checkbox>
            <Checkbox checked="indeterminate">Mixed</Checkbox>
            <Checkbox disabled>Disabled</Checkbox>
          </Row>
          <Row className="gap-brax-6">
            <Switch>Allow paid usage</Switch>
            <Switch defaultChecked>Allow paid usage</Switch>
            <Switch disabled>Disabled</Switch>
          </Row>
          <RadioGroup defaultValue="codex">
            <RadioGroupItem value="codex">Codex implements, Claude reviews</RadioGroupItem>
            <RadioGroupItem value="claude">Claude implements, Codex reviews</RadioGroupItem>
            <RadioGroupItem value="off" disabled>
              Disabled
            </RadioGroupItem>
          </RadioGroup>
          <div className="grid grid-cols-1 items-end gap-brax-5 md:grid-cols-2">
            <Slider label="Max workers" defaultValue={2} min={1} max={3} />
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
          </div>
        </Section>

        <Section title="Overlays">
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
            <Tooltip content="Copy SHA" shortcut="⌘⇧C">
              <Button variant="secondary">Hover for tooltip</Button>
            </Tooltip>
            <Button variant="secondary" onClick={() => toast({ tone: "success", title: "Draft saved", body: "Your brief is saved locally." })}>
              Show toast
            </Button>
            <Button variant="secondary" onClick={() => toast({ tone: "error", title: "Worker crashed", body: "Attempt #2 exited with code 1." })}>
              Error toast
            </Button>
            <AlertDialog
              trigger={<Button variant="accent">Merge…</Button>}
              title="Merge ade/region-picker into main?"
              description="Checks passed on a566e7e and the reviewer approved. This can’t be undone from here."
              confirm="Merge"
            />
            <Button variant="outline" onClick={() => setCmd(true)}>
              Command palette <Kbd>⌘K</Kbd>
            </Button>
            <Button variant="outline" onClick={() => setSheet(true)}>
              Open sheet
            </Button>
          </Row>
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

        <Section title="Feedback">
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
          <Row className="gap-brax-5">
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
            <Skeleton shape="line" />
            <Skeleton shape="circle" />
          </Row>
          <Skeleton shape="block" />
          <EmptyState icon={<GitBranch />} title="No tasks yet" action={<Button variant="accent">Write a goal</Button>}>
            Message the manager with a goal. It will split the work and start workers.
          </EmptyState>
        </Section>

        <Section title="Navigation">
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
          <div className="flex gap-brax-6">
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
            <Breadcrumb items={["Projects", "ade-spike", "ui/foundation"]} />
          </div>
        </Section>

        <Section title="Cards & Rows">
          <div className="flex flex-col gap-brax-2">
            <TaskRow title="Fix region picker overflow at 800pt" meta="ade/region-picker · codex worker · a566e7e" state="working" onClick={() => {}} />
            <TaskRow title="Bundle Geist and Inter locally" meta="ui/foundation · claude worker · 2c41f0b" state="in-review" selected onClick={() => {}} />
            <TaskRow title="Pin Codex to 0.158" meta="chore/pin · 91be0aa" state="done" />
          </div>
          <div className="grid grid-cols-1 items-start gap-brax-5 md:grid-cols-2">
            <Card>
              <CardTitle>Needs you</CardTitle>
              <CardContent>The worker wants to run a check outside the allowlist. Review the evidence and decide.</CardContent>
            </Card>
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
          </div>
          <Collapsible title="Inspect" meta="events · worktrees · logs" defaultOpen>
            <div>12:41:07 task.transition working → checking</div>
            <div>12:41:09 check.start bun test (a566e7e)</div>
            <div>12:43:52 check.pass 653 / 653</div>
          </Collapsible>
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
        </Section>

        <Section title="Chat">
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
        </Section>

        <Section title="Code & Progress">
          <CodeBlock
            file="app/src/renderer/globals.css"
            code={`:root {\n  --background: var(--gray-50);\n  --accent: var(--accent-fill-light);\n  --radius-control: 6px;\n}`}
          />
          <DiffBlock
            file="app/src/renderer/style.css"
            diff={` #composer { display: flex; }\n-#composer { gap: 6px; }\n+#composer { gap: var(--space-2); }\n+#composer { border-radius: var(--radius-container-lg); }\n .muted { color: var(--muted-foreground); }`}
          />
          <div className="grid grid-cols-1 gap-brax-5 md:grid-cols-3">
            <Progress label="Checks" value={50} />
            <Progress label="Checks" value={100} />
            <div className="flex flex-col gap-brax-2">
              <Meter label="Quota" level={2} />
              <Meter label="Quota" level={8} />
              <Meter label="Quota" level={10} />
            </div>
          </div>
        </Section>
      </main>
      <Toaster />
    </TooltipProvider>
  )
}

createRoot(document.getElementById("root")!).render(<Gallery />)
