import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// tailwind-merge needs to know the Brax theme keys, or it can't dedupe
// classes like p-brax-4 / p-brax-3 when a className overrides a default.
const twMerge = extendTailwindMerge<"brax-type">({
  extend: {
    theme: {
      spacing: ["brax-0", "brax-half", "brax-1", "brax-2", "brax-3", "brax-4", "brax-5", "brax-6", "brax-7", "brax-8"],
      radius: ["xs", "control-sm", "control", "control-lg", "container", "container-lg", "container-xl", "full"],
      shadow: ["brax-subtle", "brax-raised", "brax-overlay"],
      "inset-shadow": ["brax-press"],
      ease: ["standard", "emphasized", "exit"],
      font: ["sans", "mono", "display"],
    },
    classGroups: {
      "brax-type": [
        {
          type: [
            "display-large", "heading-h1", "heading-h2", "heading-h3",
            "body-base", "body-strong", "body-small",
            "label-base", "label-small", "label-mono", "code-base",
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** 2px ring in the accent ring color, offset 2px (Figma: Focus = 2px outside stroke). */
export const focusRing =
  "outline-none focus-visible:outline-(length:--border-focus) focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"

/** Tactile press: inset shadow + scale, both follow the Expression mode. */
export const pressable =
  "transition-[transform,opacity,background-color,box-shadow,color] duration-(--duration-fast) ease-standard active:not-disabled:not-data-disabled:scale-(--press-scale) active:not-disabled:not-data-disabled:inset-shadow-brax-press"

/** Disabled look shared by every control. */
export const disabledLook =
  "disabled:pointer-events-none disabled:opacity-(--opacity-disabled) data-disabled:pointer-events-none data-disabled:opacity-(--opacity-disabled)"

/** Enter/exit for floating popups (menus, selects, popovers). */
export const popupMotion =
  "origin-(--transform-origin) transition-[transform,opacity] duration-(--duration-fast) ease-standard data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0"

/** Dims the page behind modal surfaces (dialog, sheet, command palette). */
export const scrim =
  "fixed inset-0 z-50 bg-(--gray-950)/40 transition-opacity duration-(--duration-base) ease-standard data-starting-style:opacity-0 data-ending-style:opacity-0"
