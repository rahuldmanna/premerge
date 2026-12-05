/**
 * Reusable Tailwind class helpers for status badges and action buttons.
 *
 * All colors derive from CSS custom properties defined in `app/globals.css`
 * so light and dark themes stay centralized and consistent.
 */

import { cn } from "@/lib/utils";

/** Background, border, and text colors for inline status badges. */
export const statusBadgeClass = {
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
  danger: "border-destructive/30 bg-destructive/10 text-destructive",
  info: "border-info/30 bg-info/10 text-info",
  neutral: "border-border bg-muted text-muted-foreground",
} as const;

/** Button variants for semantic actions like "Install" or "Disconnect". */
export const statusButtonClass = {
  success:
    "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50",
  danger:
    "border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive/15 focus-visible:ring-destructive/30",
  warning:
    "border-warning/40 bg-warning/10 text-warning hover:bg-warning/15 focus-visible:ring-warning/30",
} as const;

/**
 * Builds a complete className string for a small status badge pill.
 *
 * @param tone - Semantic color from `statusBadgeClass` keys.
 * @param className - Optional extra classes (e.g. `gap-1` when an icon is inside).
 * @returns A merged Tailwind class string ready for a `<span>`.
 */
export function statusBadge(
  tone: keyof typeof statusBadgeClass,
  className?: string
) {
  return cn(
    "inline-flex shrink-0 items-center whitespace-nowrap rounded-sm border px-2 py-0.5 text-[11px] font-medium capitalize",
    statusBadgeClass[tone],
    className
  );
}
