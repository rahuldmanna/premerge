/**
 * Reusable PreMerge brand mark and wordmark.
 *
 * Uses a clean inline SVG mark (two converging merge paths and a verified node)
 * so it stays crisp at every size and requires no raster assets.
 */

import { cn } from "@/lib/utils";

type PreMergeLogoProps = {
  /** Show the "PreMerge" wordmark beside the icon mark. */
  showWordmark?: boolean;
  /** Optional subtitle/tag next to the wordmark. */
  showTag?: boolean;
  /** Pixel size preset for the square brand mark. */
  size?: "sm" | "md" | "lg";
  className?: string;
};

const MARK_SIZES = {
  sm: "size-7",
  md: "size-8",
  lg: "size-9",
} as const;

/**
 * Vector PreMerge mark + optional wordmark.
 *
 * @param showWordmark - Whether to display the "PreMerge" text label.
 * @param showTag - Whether to show a subtle monospace "PR AI" badge.
 * @param size - Mark size preset.
 * @param className - Optional wrapper class names.
 * @returns Brand mark component.
 */
export function PreMergeLogo({
  showWordmark = true,
  showTag = false,
  size = "md",
  className,
}: PreMergeLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs ring-1 ring-primary/30",
          MARK_SIZES[size]
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="size-4.5" fill="none">
          <path
            d="M8 5.5V18.5M8 12.5C8 10.2 9.8 8.5 12.2 8.5H14.5M16.5 8.5C16.5 12 13.6 14 8 15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="5.5" r="1.9" fill="currentColor" />
          <circle cx="8" cy="18.5" r="1.9" fill="currentColor" />
          <circle cx="16.5" cy="8.5" r="2.2" fill="currentColor" />
        </svg>
      </span>
      {showWordmark ? (
        <span className="inline-flex items-center gap-2">
          <span className="font-semibold tracking-tight text-foreground">
            PreMerge
          </span>
          {showTag ? (
            <span className="rounded-sm border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-primary">
              AI
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
