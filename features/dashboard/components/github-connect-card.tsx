/**
 * GitHub App connection card on the `/dashboard/github` page.
 *
 * Shows whether the user has installed the PreMerge GitHub App, which
 * account it is installed on, requested permissions, and install/disconnect actions.
 */

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  ExternalLinkIcon,
  ShieldCheckIcon,
  UnplugIcon,
  WebhookIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GithubIcon } from "@/features/dashboard/components/icons/github-icon";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import {
  statusBadge,
  statusButtonClass,
} from "@/features/dashboard/lib/status-styles";
import type { GithubInstallationStatus } from "@/features/dashboard/lib/types";
import { getGithubInstallUrl } from "@/features/github/utils/github-app";
import { disconnectGithubApp } from "@/lib/actions/github";
import { cn } from "@/lib/utils";

type GithubConnectCardProps = {
  userId: string;
  installation: GithubInstallationStatus;
};

const PERMISSION_ITEMS = [
  {
    icon: ShieldCheckIcon,
    title: "Scoped repository access",
    description:
      "Read metadata, diffs, and source files only for repositories you explicitly grant.",
  },
  {
    icon: WebhookIcon,
    title: "Automatic PR webhooks",
    description:
      "Listens to opened, synchronized, and reopened pull request events in real time.",
  },
  {
    icon: CheckCircle2Icon,
    title: "Direct PR review comments",
    description:
      "Posts structured markdown review feedback directly onto your GitHub pull requests.",
  },
];

function ConnectedDetails({
  accountLogin,
  installedAt,
}: {
  accountLogin: string | null;
  installedAt: string | null;
}) {
  const connectedAgo = installedAt
    ? formatDistanceToNow(new Date(installedAt), { addSuffix: true })
    : null;

  return (
    <div className="rounded-md border border-success/25 bg-success/5 p-4 text-xs">
      <p className="text-foreground">
        Active installation on{" "}
        <span className="font-mono font-semibold text-success">
          @{accountLogin ?? "github-account"}
        </span>
        {connectedAgo ? (
          <span className="text-muted-foreground"> · connected {connectedAgo}</span>
        ) : null}
      </p>
      <p className="mt-1 text-muted-foreground">
        PreMerge can list your selected repositories and post automated AI review
        comments whenever pull requests are opened or updated.
      </p>
    </div>
  );
}

function DisconnectedDetails() {
  return (
    <div className="rounded-md border border-border bg-muted/30 p-4 text-xs text-muted-foreground">
      Install the PreMerge GitHub App on your personal account or organization.
      You choose whether to grant access to all repositories or only specific ones.
    </div>
  );
}

function ConnectedActions() {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href={DASHBOARD_ROUTES.repos} />}
        >
          Browse repositories
          <ArrowRightIcon className="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          nativeButton={false}
          render={<Link href={DASHBOARD_ROUTES.pullRequests} />}
        >
          View pull requests
        </Button>
      </div>

      <form action={disconnectGithubApp}>
        <Button
          type="submit"
          variant="outline"
          className={statusButtonClass.danger}
        >
          <UnplugIcon className="size-3.5" />
          Disconnect GitHub App
        </Button>
      </form>
    </div>
  );
}

function DisconnectedActions({ installUrl }: { installUrl: string }) {
  return (
    <Button
      nativeButton={false}
      render={<a href={installUrl} />}
      className={statusButtonClass.success}
    >
      <GithubIcon className="size-4" />
      Install GitHub App
      <ExternalLinkIcon className="size-3.5 opacity-80" />
    </Button>
  );
}

/**
 * Main card UI for managing the GitHub App installation.
 */
export function GithubConnectCard({
  userId,
  installation,
}: GithubConnectCardProps) {
  const { connected, accountLogin, installedAt } = installation;
  const installUrl = getGithubInstallUrl(userId);

  const statusTone = connected ? ("success" as const) : ("neutral" as const);
  const statusLabel = connected ? "Connected" : "Not connected";

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <Card className={cn("max-w-3xl", connected && "border-success/30")}>
        <CardHeader className="border-b border-border/60">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-lg border",
                  connected
                    ? "border-success/30 bg-success/10 text-success"
                    : "border-border bg-muted text-foreground"
                )}
              >
                <GithubIcon className="size-5" />
              </span>
              <div>
                <CardTitle className="text-base font-semibold">
                  PreMerge GitHub App
                </CardTitle>
                <CardDescription>
                  Connect your GitHub account or organization to authorize PR
                  reviews and optional codebase indexing.
                </CardDescription>
              </div>
            </div>
            <span className={statusBadge(statusTone)}>{statusLabel}</span>
          </div>
        </CardHeader>

        <CardContent className="space-y-5 pt-2">
          {connected ? (
            <ConnectedDetails
              accountLogin={accountLogin}
              installedAt={installedAt}
            />
          ) : (
            <DisconnectedDetails />
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            {PERMISSION_ITEMS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-md border border-border/80 bg-background/60 p-3.5"
              >
                <Icon className="size-4 text-primary" />
                <p className="mt-2.5 text-xs font-medium text-foreground">
                  {title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </CardContent>

        <CardFooter className="bg-muted/20">
          {connected ? (
            <ConnectedActions />
          ) : (
            <DisconnectedActions installUrl={installUrl} />
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
