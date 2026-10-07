import * as React from "react"
import { Bot, User } from "lucide-react"

import { cn } from "@/lib/utils"

// Figma: Message. Chat is a transcript, not bubbles: You block, Manager with a mono label,
// System as an event line. Agent text renders as plain text (no HTML, no markdown injection).
type MessageProps = Omit<React.ComponentProps<"div">, "role"> & {
  role: "you" | "manager" | "system"
  /** Override the role label (e.g. a worker name). */
  name?: string
  children: React.ReactNode
}

function Message({ role, name, className, children, ...props }: MessageProps) {
  if (role === "system") {
    return (
      <div data-slot="message" data-role="system" className={cn("rounded-container p-brax-2 text-muted-foreground type-code-base", className)} {...props}>
        {children}
      </div>
    )
  }
  const you = role === "you"
  return (
    <div
      data-slot="message"
      data-role={role}
      className={cn("flex gap-brax-3 rounded-container p-brax-3", you && "bg-secondary", className)}
      {...props}
    >
      <div
        aria-hidden
        className={cn(
          "flex size-(--icon-xl) shrink-0 items-center justify-center rounded-control [&_svg]:size-(--icon-sm)",
          you ? "bg-muted text-foreground" : "bg-primary text-primary-foreground"
        )}
      >
        {you ? <User /> : <Bot />}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-brax-1">
        <span className="text-muted-foreground type-label-mono">{name ?? (you ? "You" : "Manager")}</span>
        <div className="whitespace-pre-wrap break-words text-foreground type-body-base">{children}</div>
      </div>
    </div>
  )
}

export { Message, type MessageProps }
