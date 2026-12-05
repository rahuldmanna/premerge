/**
 * Top bar and page intro header shown on every dashboard page.
 *
 * Combines a sticky navigation bar (sidebar toggle, breadcrumbs, actions,
 * and theme toggle) with a clear page title/description block underneath.
 */

"use client";

import type { ReactNode } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardBreadcrumbs } from "@/features/dashboard/components/dashboard-breadcrumbs";

type DashboardHeaderProps = {
  title: string;
  description?: string;
  /** Optional custom label for the final breadcrumb segment (e.g. `"PR #42"`). */
  breadcrumbLabel?: string;
  /** Optional right-aligned actions shown in the page title row. */
  actions?: ReactNode;
};

/**
 * Sticky dashboard header with breadcrumbs, theme toggle, and title block.
 */
export function DashboardHeader({
  title,
  description,
  breadcrumbLabel,
  actions,
}: DashboardHeaderProps) {
  return (
    <>
      <header className="sticky top-0 z-20 flex h-13 shrink-0 items-center justify-between gap-3 border-b border-border/80 bg-background/85 px-4 backdrop-blur-md lg:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 h-4" />
          <DashboardBreadcrumbs leafLabel={breadcrumbLabel} />
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
        </div>
      </header>

      <div className="flex flex-col gap-3 border-b border-border/60 bg-muted/15 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          {description ? (
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
      </div>
    </>
  );
}
