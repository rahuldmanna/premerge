/**
 * Single pull request detail page (`/dashboard/pull-requests/[id]`).
 *
 * Shows PR metadata, GitHub link, review status, and full AI review markdown.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  BotIcon,
  ClockIcon,
  ExternalLinkIcon,
  GitBranchIcon,
  GitPullRequestIcon,
  SparklesIcon,
  UserIcon,
} from "lucide-react";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { statusBadge } from "@/features/dashboard/lib/status-styles";
import { getUserInstallationId } from "@/features/github/server/installation";
import { AiReviewMarkdown } from "@/features/pull-requests/components/ai-review-markdown";
import { getPullRequestById } from "@/features/pull-requests/server/get-pull-request";
import type { PullRequestStatus } from "@/features/pull-requests/types/pull-request";
import {
  PR_STATUS_LABELS,
  getPrStatusTone,
} from "@/features/pull-requests/utils/status";
import { requireAuth } from "@/lib/auth-session";

export const metadata: Metadata = {
  title: "Pull Request Review · Dashboard",
};

function ReviewBody({
  review,
  status,
}: {
  review: string | null;
  status: PullRequestStatus;
}) {
  if (status === "rate_limited") {
    return (
      <Alert variant="destructive">
        <AlertTriangleIcon />
        <AlertTitle>Monthly free review limit reached</AlertTitle>
        <AlertDescription>
          This pull request could not be reviewed because your account reached the
          monthly Free plan quota. Upgrade to Pro for unlimited reviews or wait
          until next month.
        </AlertDescription>
        <AlertAction>
          <Button
            size="xs"
            nativeButton={false}
            render={<Link href={DASHBOARD_ROUTES.settings} />}
          >
            Upgrade to Pro
          </Button>
        </AlertAction>
      </Alert>
    );
  }

  if (!review) {
    return (
      <div className="flex items-start gap-3 rounded-md border border-border bg-muted/30 p-4">
        <ClockIcon className="mt-0.5 size-4 shrink-0 text-primary" />
        <div className="space-y-1">
          <p className="text-xs font-medium text-foreground">
            Review in progress
          </p>
          <p className="text-xs text-muted-foreground">
            PreMerge is analyzing the diff and generating feedback. Refresh in a
            moment once the review completes.
          </p>
        </div>
      </div>
    );
  }

  return <AiReviewMarkdown review={review} />;
}

export default async function PullRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await requireAuth();
  const installationId = await getUserInstallationId(session.user.id);

  if (!installationId) {
    notFound();
  }

  const pullRequest = await getPullRequestById(installationId, id);

  if (!pullRequest) {
    notFound();
  }

  const status = pullRequest.status as PullRequestStatus;
  const prUrl = `https://github.com/${pullRequest.repoFullName}/pull/${pullRequest.prNumber}`;
  const openedAgo = formatDistanceToNow(pullRequest.createdAt, {
    addSuffix: true,
  });
  const reviewedAgo = pullRequest.reviewedAt
    ? formatDistanceToNow(pullRequest.reviewedAt, { addSuffix: true })
    : null;

  return (
    <>
      <DashboardHeader
        title={`PR #${pullRequest.prNumber} · ${pullRequest.title}`}
        description={pullRequest.repoFullName}
        breadcrumbLabel={`PR #${pullRequest.prNumber}`}
        actions={
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<a href={prUrl} target="_blank" rel="noreferrer" />}
          >
            View on GitHub
            <ExternalLinkIcon className="size-3.5" />
          </Button>
        }
      />

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href={DASHBOARD_ROUTES.pullRequests} />}
          >
            <ArrowLeftIcon className="size-3.5" />
            Back to pull requests
          </Button>
        </div>

        <Card>
          <CardHeader className="border-b border-border/60 bg-muted/20">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-2.5">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-primary">
                  <GitPullRequestIcon className="size-4" />
                </span>
                <div className="min-w-0 space-y-1">
                  <CardTitle className="flex flex-wrap items-center gap-2 text-base font-semibold">
                    <span>{pullRequest.title}</span>
                    <span className="rounded-sm border border-border bg-background px-1.5 py-0.5 font-mono text-xs font-normal text-muted-foreground">
                      #{pullRequest.prNumber}
                    </span>
                  </CardTitle>
                  <CardDescription className="font-mono text-xs">
                    {pullRequest.repoFullName}
                  </CardDescription>
                </div>
              </div>
              <span className={statusBadge(getPrStatusTone(status))}>
                {PR_STATUS_LABELS[status]}
              </span>
            </div>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <UserIcon className="size-3.5" />
              Author:{" "}
              <span className="font-medium text-foreground">
                {pullRequest.authorLogin ?? "unknown"}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GitBranchIcon className="size-3.5" />
              Base:{" "}
              <span className="rounded-sm border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                {pullRequest.baseBranch}
              </span>
            </span>
            <span>Opened {openedAgo}</span>
            {reviewedAgo ? <span>Reviewed {reviewedAgo}</span> : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-border/60 bg-muted/20">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                <BotIcon className="size-4 text-primary" />
                PreMerge AI Review
              </CardTitle>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                <SparklesIcon className="size-3 text-primary" />
                Context-aware diff analysis
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <ReviewBody review={pullRequest.reviewComment} status={status} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
