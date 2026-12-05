/**
 * Left sidebar shell for the authenticated PreMerge dashboard.
 *
 * Composes the PreMerge brand mark, navigation (`DashboardNav`), and the
 * user account dropdown in the footer. Uses inset + icon-collapsible mode.
 */

import Link from "next/link";

import { PreMergeLogo } from "@/components/brand/premerge-logo";
import type { UserMenuUser } from "@/components/user/user-menu";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { DashboardNav } from "@/features/dashboard/components/dashboard-nav";
import { SidebarUserButton } from "@/features/dashboard/components/sidebar-user-button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";

type DashboardSidebarProps = {
  user: UserMenuUser;
  plan?: string;
};

/**
 * Full dashboard sidebar with PreMerge branding, nav links, and user menu.
 */
export function DashboardSidebar({ user, plan = "Free" }: DashboardSidebarProps) {
  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader className="pb-1">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip="PreMerge"
              className="hover:bg-sidebar-accent/70"
              render={
                <Link href={DASHBOARD_ROUTES.overview}>
                  <PreMergeLogo
                    size="sm"
                    showTag
                    className="group-data-[collapsible=icon]:[&>span:last-child]:hidden"
                  />
                </Link>
              }
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <DashboardNav />
      </SidebarContent>
      <SidebarFooter className="pt-1">
        <SidebarSeparator />
        <SidebarUserButton user={user} plan={plan} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
