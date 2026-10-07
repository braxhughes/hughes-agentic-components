import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { Bot } from "lucide-react"

import { cn } from "@/lib/utils"

// Figma: Avatar. People are circles with initials; agents are squircles with a glyph,
// so an agent is never mistaken for a person at a glance.
type AvatarProps = Omit<AvatarPrimitive.Root.Props, "children"> & {
  kind?: "person" | "agent"
  size?: "sm" | "md"
  initials?: string
  src?: string
  /** Agent glyph (defaults to a bot icon). */
  glyph?: React.ReactNode
  alt?: string
}

function Avatar({ kind = "person", size = "md", initials, src, glyph, alt, className, ...props }: AvatarProps) {
  const agent = kind === "agent"
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-kind={kind}
      data-size={size}
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden border-(length:--border-hairline) border-border select-none",
        size === "sm" ? "size-(--icon-xl)" : "size-8",
        agent ? "rounded-control-lg bg-primary text-primary-foreground" : "rounded-full bg-secondary text-secondary-foreground",
        agent ? (size === "sm" ? "[&_svg]:size-(--icon-sm)" : "[&_svg]:size-(--icon-md)") : size === "sm" ? "type-label-mono" : "type-label-small",
        className
      )}
      {...props}
    >
      {src && <AvatarPrimitive.Image src={src} alt={alt ?? initials ?? ""} className="size-full object-cover" />}
      <AvatarPrimitive.Fallback className="inline-flex items-center justify-center">
        {agent ? (glyph ?? <Bot aria-hidden />) : initials}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  )
}

export { Avatar, type AvatarProps }
