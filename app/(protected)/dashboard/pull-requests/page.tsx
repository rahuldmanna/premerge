/**
 * Pull requests list page (`/dashboard/pull-requests`).
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DashboardEmptyState } from "@/features/dashboard/components/dashboard-empty-state";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { GithubIcon } from "@/features/dashboard/components/icons/github-icon";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { getUserInstallationId } from "@/features/github/server/installation";
import { PullRequestsList } from "@/features/pull-requests/components/pull-requests-list";
import { getPullRequestsByRepo } from "@/features/pull-requests/server/get-pull-requests";
import { requireAuth } from "@/lib/auth-session";

export const metadata: Metadata = {
  title: "Pull Requests · Dashboard",
};

function PullRequestsNotConnected() {
  return (
    <div className="flex flex-1 p-6">
      <DashboardEmptyState
        icon={GithubIcon}
        title="GitHub App not connected"
        description="Install the PreMerge GitHub App first to automatically capture and review pull requests across your repositories."
        action={
          <Button
            nativeButton={false}
            render={<Link href={DASHBOARD_ROUTES.github} />}
          >
            Go to GitHub App
            <ArrowRightIcon className="size-3.5" />
          </Button>
        }
      />
    </div>
  );
}

export default async function DashboardPullRequestsPage() {
  const session = await requireAuth();
  const installationId = await getUserInstallationId(session.user.id);

  const header = (
    <DashboardHeader
      title="Pull Requests"
      description="Pull requests captured via GitHub webhooks along with their AI code reviews."
    />
  );

  if (!installationId) {
    return (
      <>
        {header}
        <PullRequestsNotConnected />
      </>
    );
  }

  const repos = await getPullRequestsByRepo(installationId);

  return (
    <>
      {header}
      <PullRequestsList repos={repos} />
    </>
  );
}
