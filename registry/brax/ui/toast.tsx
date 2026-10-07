import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react"

import { cn, focusRing } from "@/lib/utils"

// Figma: Toast. Transient; use Alert for persistent, in-page messages.
// Mount <Toaster /> once, then call toast({ tone: "error", title: "Worker crashed", body: "..." }) anywhere.
type Tone = "neutral" | "success" | "error" | "warning"

const manager = ToastPrimitive.createToastManager()

function toast({ tone = "neutral", title, body, timeout }: { tone?: Tone; title: string; body?: string; timeout?: number }) {
  return manager.add({ type: tone, title, description: body, timeout })
}
toast.dismiss = (id: string) => manager.close(id)

const icons: Record<Tone, React.ReactNode> = {
  neutral: <Info aria-hidden />,
  success: <CircleCheck aria-hidden className="text-success" />,
  error: <CircleAlert aria-hidden className="text-destructive" />,
  warning: <TriangleAlert aria-hidden className="text-warning" />,
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()
  return toasts.map((t) => {
    const tone = (t.type as Tone) ?? "neutral"
    return (
      <ToastPrimitive.Root
        key={t.id}
        toast={t}
        data-slot="toast"
        data-tone={tone}
        className={cn(
          "absolute right-0 bottom-0 w-full rounded-container border-(length:--border-hairline) border-border bg-popover text-popover-foreground shadow-brax-overlay",
          "z-[calc(1000-var(--toast-index))] [transform:translateY(calc(var(--toast-index)*-8px))_scale(calc(1-var(--toast-index)*0.04))]",
          "transition-[transform,opacity] duration-(--duration-base) ease-standard",
          "data-starting-style:translate-y-4 data-starting-style:opacity-0 data-ending-style:opacity-0 data-limited:opacity-0"
        )}
      >
        <ToastPrimitive.Content className="flex items-start gap-brax-3 p-brax-3">
          <span className="flex shrink-0 text-muted-foreground [&_svg]:size-(--icon-lg)">{icons[tone]}</span>
          <div className="flex min-w-0 flex-1 flex-col gap-brax-half">
            <ToastPrimitive.Title className="text-foreground type-body-strong" />
            <ToastPrimitive.Description className="text-muted-foreground type-body-small" />
          </div>
          <ToastPrimitive.Close
            aria-label="Dismiss"
            className={cn("flex shrink-0 rounded-control text-muted-foreground hover:text-foreground [&_svg]:size-(--icon-md)", focusRing)}
          >
            <X aria-hidden />
          </ToastPrimitive.Close>
        </ToastPrimitive.Content>
      </ToastPrimitive.Root>
    )
  })
}

function Toaster({ timeout = 5000, ...props }: Omit<ToastPrimitive.Provider.Props, "toastManager" | "children">) {
  return (
    <ToastPrimitive.Provider toastManager={manager} timeout={timeout} {...props}>
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport className="fixed right-brax-4 bottom-brax-4 z-50 w-[360px] max-w-[calc(100vw-2*var(--space-4))] outline-none">
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  )
}

export { Toaster, toast, type Tone as ToastTone }
