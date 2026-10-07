import * as React from "react"
import { ArrowUp, LoaderCircle } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Figma: Composer. Grows to 8 lines, then scrolls. Enter sends, Shift+Enter adds a line.
// Sending shows a spinner and disables the button.
type ComposerProps = Omit<React.ComponentProps<"textarea">, "onSubmit"> & {
  onSend: (text: string) => void
  sending?: boolean
  hint?: React.ReactNode
}

function Composer({ onSend, sending = false, hint, placeholder = "Message the manager", className, value, defaultValue, onChange, ...props }: ComposerProps) {
  const [inner, setInner] = React.useState(String(defaultValue ?? ""))
  const text = value !== undefined ? String(value) : inner
  const ref = React.useRef<HTMLTextAreaElement>(null)

  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = "auto"
    const line = parseFloat(getComputedStyle(el).lineHeight) || 22
    el.style.height = `${Math.min(el.scrollHeight, line * 8)}px`
  }, [text])

  const send = () => {
    const t = text.trim()
    if (!t || sending) return
    onSend(t)
    if (value === undefined) setInner("")
  }

  return (
    <div
      data-slot="composer"
      data-sending={sending || undefined}
      className={cn(
        "flex flex-col gap-brax-2 rounded-container-lg border-(length:--border-hairline) border-input bg-card p-brax-3",
        "transition-[border-color,outline-color] duration-(--duration-fast) ease-standard",
        "has-focus-visible:outline-(length:--border-focus) has-focus-visible:-outline-offset-1 has-focus-visible:outline-ring has-focus-visible:outline-solid",
        className
      )}
    >
      <textarea
        ref={ref}
        rows={1}
        value={text}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => {
          if (value === undefined) setInner(e.target.value)
          onChange?.(e)
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault()
            send()
          }
        }}
        className="w-full resize-none overflow-y-auto bg-transparent text-foreground outline-none type-body-base placeholder:text-muted-foreground"
        {...props}
      />
      <div className="flex items-center gap-brax-2">
        <span className="flex-1 text-muted-foreground type-label-mono">{sending ? "Sending…" : (hint ?? "⏎ Send  ·  ⇧⏎ Newline")}</span>
        <Button variant="primary" size="icon" aria-label="Send" disabled={sending || !text.trim()} onClick={send}>
          {sending ? <LoaderCircle className="animate-spin motion-reduce:animate-none" /> : <ArrowUp />}
        </Button>
      </div>
    </div>
  )
}

export { Composer, type ComposerProps }
