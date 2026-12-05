/**
 * User account dropdown menu — avatar, profile info, quick workspace links,
 * and sign out.
 */

"use client";

import { useRouter } from "next/navigation";
import {
  ChevronsUpDownIcon,
  LogOutIcon,
  SettingsIcon,
} from "lucide-react";

import { GithubIcon } from "@/features/dashboard/components/icons/github-icon";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { authClient } from "@/lib/auth-client";
import { SIGN_IN_PATH } from "@/lib/auth-routes";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** Default plan label when none is passed from the server. */
const DEFAULT_PLAN = "Free";

/** Minimal user fields needed to render the menu. */
export type UserMenuUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

/** `compact` — icon-only trigger; `profile` — avatar + name in the trigger. */
export type UserMenuTriggerVariant = "compact" | "profile";

type UserMenuProps = {
  user: UserMenuUser;
  /** `compact` — avatar-only trigger; `profile` — avatar + name in the trigger. */
  variant?: UserMenuTriggerVariant;
  plan?: string;
  className?: string;
};

/**
 * Resolves a display name from name or email local-part.
 *
 * @param user - User object with optional name and email.
 * @returns Trimmed name, email username, or fallback `"User"`.
 */
export function getDisplayName(user: UserMenuUser) {
  return user.name?.trim() || user.email?.split("@")[0] || "User";
}

/**
 * Builds two-letter initials for avatar fallback.
 *
 * @param user - User object with optional name and email.
 * @returns Uppercase initials (e.g. `"JD"` for John Doe).
 */
export function getInitials(user: UserMenuUser) {
  const source = user.name?.trim() || user.email || "U";
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return source.slice(0, 2).toUpperCase();
}

function getPlanBadgeVariant(plan: string): "info" | "secondary" {
  if (plan.toLowerCase() === "pro") {
    return "info";
  }

  return "secondary";
}

/**
 * Avatar with image or initials fallback.
 */
function UserAvatar({
  user,
  size = "default",
}: {
  user: UserMenuUser;
  size?: "default" | "sm" | "lg";
}) {
  return (
    <Avatar size={size} className="ring-1 ring-border">
      {user.image ? (
        <AvatarImage src={user.image} alt={getDisplayName(user)} />
      ) : null}
      <AvatarFallback className="bg-primary/10 font-mono text-[11px] font-medium text-primary">
        {getInitials(user)}
      </AvatarFallback>
    </Avatar>
  );
}

/**
 * Dropdown menu with user profile header, quick links, and sign-out action.
 */
export function UserMenu({
  user,
  variant = "profile",
  plan = DEFAULT_PLAN,
  className,
}: UserMenuProps) {
  const router = useRouter();
  const displayName = getDisplayName(user);
  const badgeVariant = getPlanBadgeVariant(plan);

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push(SIGN_IN_PATH);
        },
      },
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(className)}
        render={
          variant === "compact" ? (
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              aria-label="Open account menu"
            />
          ) : (
            <Button
              variant="ghost"
              className="h-11 w-full justify-start gap-2.5 px-2 hover:bg-sidebar-accent"
              aria-label="Open account menu"
            />
          )
        }
      >
        <UserAvatar user={user} size={variant === "compact" ? "default" : "sm"} />
        {variant === "profile" ? (
          <>
            <span className="flex min-w-0 flex-1 flex-col text-left leading-tight group-data-[collapsible=icon]:hidden">
              <span className="truncate text-xs font-medium text-sidebar-foreground">
                {displayName}
              </span>
              <span className="truncate font-mono text-[10px] text-muted-foreground">
                {plan} plan
              </span>
            </span>
            <ChevronsUpDownIcon className="size-3.5 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
          </>
        ) : null}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={6} className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="p-0 font-normal">
            <div className="flex items-start gap-2.5 px-2 py-2">
              <UserAvatar user={user} />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="truncate text-xs font-semibold text-foreground">
                  {displayName}
                </p>
                {user.email ? (
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                ) : null}
                <Badge variant={badgeVariant} className="w-fit font-mono text-[10px]">
                  {plan} plan
                </Badge>
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => router.push(DASHBOARD_ROUTES.github)}
          >
            <GithubIcon className="size-3.5" />
            GitHub App
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => router.push(DASHBOARD_ROUTES.settings)}
          >
            <SettingsIcon className="size-3.5" />
            Settings & billing
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive" onClick={handleSignOut}>
            <LogOutIcon className="size-3.5" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type UserMenuWithSessionProps = Omit<UserMenuProps, "user">;

/**
 * User menu that loads the current session client-side.
 */
export function UserMenuWithSession(props: UserMenuWithSessionProps) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending || !session?.user) {
    return null;
  }

  return <UserMenu user={session.user} {...props} />;
}
