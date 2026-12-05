/**
 * Footer slot in the dashboard sidebar that displays the signed-in user.
 */

"use client";

import { UserMenu, type UserMenuUser } from "@/components/user/user-menu";
import { SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";

type SidebarUserButtonProps = {
  user: UserMenuUser;
  plan?: string;
};

/**
 * Displays the user account menu at the bottom of the dashboard sidebar.
 */
export function SidebarUserButton({ user, plan }: SidebarUserButtonProps) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <UserMenu
          user={user}
          plan={plan}
          variant="profile"
          className="w-full"
        />
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
