/**
 * Layout wrapper that pairs the inset sidebar with the main workspace card.
 */

import type { UserMenuUser } from "@/components/user/user-menu";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DashboardSidebar } from "@/features/dashboard/components/dashboard-sidebar";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

type DashboardShellProps = {
  children: React.ReactNode;
  user: UserMenuUser;
  plan?: string;
};

/**
 * Two-column dashboard layout: sidebar + framed main workspace.
 */
export function DashboardShell({
  children,
  user,
  plan,
}: DashboardShellProps) {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <DashboardSidebar user={user} plan={plan} />
        <SidebarInset className="min-h-svh overflow-x-hidden md:border md:border-border/70">
          {children}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
