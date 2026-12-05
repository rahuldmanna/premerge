/**
 * Repositories page (`/dashboard/repos`).
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DashboardEmptyState } from "@/features/dashboard/components/dashboard-empty-state";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { GithubIcon } from "@/features/dashboard/components/icons/github-icon";
import { ReposList } from "@/features/dashboard/components/repos-list";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { getInstallationStatus } from "@/features/github/server/installation";
import { requireAuth } from "@/lib/auth-session";

export const metadata: Metadata = {
  title: "Repositories · Dashboard",
};

function ReposNotConnected() {
  return (
    <div className="flex flex-1 p-6">
      <DashboardEmptyState
        icon={GithubIcon}
        title="GitHub App not connected"
        description="Install the PreMerge GitHub App first to browse your connected repositories and optionally index codebases for deeper PR context."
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

export default async function DashboardReposPage() {
  const session = await requireAuth();
  const installation = await getInstallationStatus(session.user.id);

  const header = (
    <DashboardHeader
      title="Repositories"
      description="Repositories accessible to PreMerge. Sync a codebase to include cross-file context in PR reviews."
      actions={
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href={DASHBOARD_ROUTES.github} />}
        >
          <GithubIcon className="size-3.5" />
          App settings
        </Button>
      }
    />
  );

  if (!installation.connected) {
    return (
      <>
        {header}
        <ReposNotConnected />
      </>
    );
  }

  return (
    <>
      {header}
      <ReposList />
    </>
  );
}
