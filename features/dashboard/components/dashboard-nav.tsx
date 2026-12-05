/**
 * Sidebar navigation links for the PreMerge dashboard workspace.
 *
 * Splits navigation cleanly into Workspace and Configuration sections and
 * highlights the active route based on the current URL pathname.
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FolderGit2Icon,
  GitPullRequestIcon,
  LayoutDashboardIcon,
  SettingsIcon,
} from "lucide-react";

import { GithubIcon } from "@/features/dashboard/components/icons/github-icon";
import {
  DASHBOARD_NAV_ITEMS,
  type DashboardRoute,
} from "@/features/dashboard/lib/routes";
import { cn } from "@/lib/utils";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

/** Maps icon keys from `DASHBOARD_NAV_ITEMS` to React icon components. */
const NAV_ICONS = {
  "layout-dashboard": LayoutDashboardIcon,
  "folder-git-2": FolderGit2Icon,
  "git-pull-request": GitPullRequestIcon,
  github: GithubIcon,
  settings: SettingsIcon,
} as const;

const WORKSPACE_HREFS = new Set<DashboardRoute>([
  "/dashboard",
  "/dashboard/repos",
  "/dashboard/pull-requests",
]);

function isNavActive(pathname: string, href: DashboardRoute) {
  if (href === "/dashboard") {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavSection({
  label,
  items,
  pathname,
}: {
  label: string;
  items: readonly (typeof DASHBOARD_NAV_ITEMS)[number][];
  pathname: string;
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/80">
        {label}
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu className="gap-0.5">
          {items.map((item) => {
            const Icon = NAV_ICONS[item.icon];
            const active = isNavActive(pathname, item.href);

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  isActive={active}
                  tooltip={item.title}
                  className={cn(
                    "relative h-8.5 gap-2.5 text-xs transition-colors",
                    active &&
                      "bg-sidebar-accent font-medium text-foreground shadow-2xs ring-1 ring-border/70"
                  )}
                  render={
                    <Link href={item.href}>
                      <Icon
                        className={cn(
                          "size-4 transition-colors",
                          active ? "text-primary" : "text-muted-foreground"
                        )}
                      />
                      <span>{item.title}</span>
                    </Link>
                  }
                />
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

/**
 * Renders the Workspace and Configuration navigation groups.
 */
export function DashboardNav() {
  const pathname = usePathname();
  const workspaceItems = DASHBOARD_NAV_ITEMS.filter((item) =>
    WORKSPACE_HREFS.has(item.href)
  );
  const configItems = DASHBOARD_NAV_ITEMS.filter(
    (item) => !WORKSPACE_HREFS.has(item.href)
  );

  return (
    <>
      <NavSection
        label="Workspace"
        items={workspaceItems}
        pathname={pathname}
      />
      <NavSection
        label="Configuration"
        items={configItems}
        pathname={pathname}
      />
    </>
  );
}
