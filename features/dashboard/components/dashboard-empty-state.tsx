/**
 * Shared empty state component for dashboard pages and sub-views.
 *
 * Wraps shadcn `Empty` primitives with a centered icon, clear heading,
 * helpful description, and optional primary action slot.
 */

import type { ComponentType, ReactNode } from "react";

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { cn } from "@/lib/utils";

type DashboardEmptyStateProps = {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
};

/**
 * Centered dashed empty state panel with consistent spacing and hierarchy.
 */
export function DashboardEmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: DashboardEmptyStateProps) {
  return (
    <Empty className={cn("bg-card/40", className)}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon className="text-muted-foreground" />
        </EmptyMedia>
        <EmptyTitle className="text-sm font-semibold">{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {action ? <EmptyContent>{action}</EmptyContent> : null}
    </Empty>
  );
}
