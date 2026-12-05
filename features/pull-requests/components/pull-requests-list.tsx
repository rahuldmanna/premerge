/**
 * Pull requests list UI grouped by repository with client-side search and
 * status filtering.
 */

"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import {
  ArrowRightIcon,
  BotIcon,
  ExternalLinkIcon,
  FolderGit2Icon,
  GitBranchIcon,
  GitPullRequestIcon,
  SearchIcon,
  UserIcon,
  XIcon,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardEmptyState } from "@/features/dashboard/components/dashboard-empty-state";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { statusBadge } from "@/features/dashboard/lib/status-styles";
import { AiReviewMarkdown } from "@/features/pull-requests/components/ai-review-markdown";
import type {
  PullRequestItem,
  PullRequestStatus,
  RepoPullRequests,
} from "@/features/pull-requests/types/pull-request";
import {
  PR_STATUS_LABELS,
  getPrStatusTone,
} from "@/features/pull-requests/utils/status";

type StatusFilter = "all" | PullRequestStatus;

function buildPrUrl(repoFullName: string, prNumber: number) {
  return `https://github.com/${repoFullName}/pull/${prNumber}`;
}

function buildRepoUrl(repoFullName: string) {
  return `https://github.com/${repoFullName}`;
}

function matchesSearch(
  repoFullName: string,
  pullRequest: PullRequestItem,
  query: string
): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return true;
  }

  return (
    pullRequest.title.toLowerCase().includes(normalized) ||
    repoFullName.toLowerCase().includes(normalized) ||
    `#${pullRequest.prNumber}`.includes(normalized) ||
    (pullRequest.authorLogin?.toLowerCase().includes(normalized) ?? false)
  );
}

function PullRequestMeta({ pullRequest }: { pullRequest: PullRequestItem }) {
  const openedAgo = formatDistanceToNow(new Date(pullRequest.createdAt), {
    addSuffix: true,
  });

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1">
        <UserIcon className="size-3" />
        {pullRequest.authorLogin ?? "unknown"}
      </span>
      <span className="inline-flex items-center gap-1 rounded-sm border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[11px]">
        <GitBranchIcon className="size-3" />
        {pullRequest.baseBranch}
      </span>
      <span>opened {openedAgo}</span>
    </div>
  );
}

function AiReviewAccordion({ pullRequest }: { pullRequest: PullRequestItem }) {
  if (pullRequest.status === "rate_limited") {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-destructive/25 bg-destructive/5 px-3 py-2 text-xs text-muted-foreground">
        <span>
          Monthly review limit reached — upgrade to Pro for unlimited reviews.
        </span>
        <Button
          size="xs"
          variant="outline"
          nativeButton={false}
          render={<Link href={DASHBOARD_ROUTES.settings} />}
        >
          Upgrade plan
        </Button>
      </div>
    );
  }

  if (!pullRequest.reviewComment) {
    return (
      <p className="rounded-md border border-border/70 bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
        The AI review is queued and will appear here automatically once ready.
      </p>
    );
  }

  return (
    <Accordion>
      <AccordionItem className="border-none">
        <AccordionTrigger className="py-1.5 text-xs text-muted-foreground hover:text-foreground hover:no-underline">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <BotIcon className="size-3.5 text-primary" />
            Quick review preview
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <div className="rounded-md border border-border bg-muted/30 p-4">
            <AiReviewMarkdown
              review={pullRequest.reviewComment}
              showSignals={false}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function PullRequestRow({
  repoFullName,
  pullRequest,
}: {
  repoFullName: string;
  pullRequest: PullRequestItem;
}) {
  const tone = getPrStatusTone(pullRequest.status);

  return (
    <div className="flex flex-col gap-2.5 border-b border-border/70 py-4 first:pt-0 last:border-b-0 last:pb-0">
      <div className="flex flex-wrap items-center gap-2">
        <GitPullRequestIcon className="size-4 shrink-0 text-primary" />
        <Link
          href={`/dashboard/pull-requests/${pullRequest.id}`}
          className="text-sm font-medium text-foreground transition-colors hover:text-primary"
        >
          {pullRequest.title}
        </Link>
        <Link
          href={buildPrUrl(repoFullName, pullRequest.prNumber)}
          target="_blank"
          rel="noreferrer"
          className="rounded-sm border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
        >
          #{pullRequest.prNumber}
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <span className={statusBadge(tone)}>
            {PR_STATUS_LABELS[pullRequest.status]}
          </span>
          <Button
            variant="ghost"
            size="xs"
            nativeButton={false}
            render={<Link href={`/dashboard/pull-requests/${pullRequest.id}`} />}
          >
            Inspect
            <ArrowRightIcon className="size-3" />
          </Button>
        </div>
      </div>

      <PullRequestMeta pullRequest={pullRequest} />
      <AiReviewAccordion pullRequest={pullRequest} />
    </div>
  );
}

function RepoCard({ repo }: { repo: RepoPullRequests }) {
  const prCount = repo.pullRequests.length;
  const prLabel = prCount === 1 ? "pull request" : "pull requests";

  return (
    <Card>
      <CardHeader className="border-b border-border/60 bg-muted/20">
        <CardTitle className="flex flex-wrap items-center gap-2 text-sm font-semibold">
          <FolderGit2Icon className="size-4 shrink-0 text-muted-foreground" />
          <span className="min-w-0 break-all font-mono text-xs sm:text-sm">
            {repo.repoFullName}
          </span>
          <span className="rounded-sm border border-border bg-background px-1.5 py-0.5 font-mono text-[11px] font-normal text-muted-foreground">
            {prCount} {prLabel}
          </span>
          <Link
            href={buildRepoUrl(repo.repoFullName)}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex items-center gap-1 text-xs font-normal text-muted-foreground transition-colors hover:text-foreground"
          >
            View on GitHub
            <ExternalLinkIcon className="size-3" />
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        {repo.pullRequests.map((pullRequest) => (
          <PullRequestRow
            key={pullRequest.id}
            repoFullName={repo.repoFullName}
            pullRequest={pullRequest}
          />
        ))}
      </CardContent>
    </Card>
  );
}

function NoPullRequestsYet() {
  return (
    <div className="flex flex-1 p-6">
      <DashboardEmptyState
        icon={GitPullRequestIcon}
        title="No pull requests reviewed yet"
        description="Open a pull request on any connected repository and PreMerge will analyze the diff automatically and post feedback on GitHub."
        action={
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={DASHBOARD_ROUTES.repos} />}
          >
            Browse Repositories
          </Button>
        }
      />
    </div>
  );
}

/**
 * Top-level pull requests list with status tabs and search filter.
 */
export function PullRequestsList({ repos }: { repos: RepoPullRequests[] }) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");

  const totalCount = useMemo(() => {
    return repos.reduce((sum, repo) => sum + repo.pullRequests.length, 0);
  }, [repos]);

  const filteredRepos = useMemo(() => {
    return repos
      .map((repo) => ({
        repoFullName: repo.repoFullName,
        pullRequests: repo.pullRequests.filter((pr) => {
          const statusMatches =
            statusFilter === "all" || pr.status === statusFilter;
          const queryMatches = matchesSearch(repo.repoFullName, pr, search);
          return statusMatches && queryMatches;
        }),
      }))
      .filter((repo) => repo.pullRequests.length > 0);
  }, [repos, statusFilter, search]);

  if (repos.length === 0) {
    return <NoPullRequestsYet />;
  }

  const hasFilters = statusFilter !== "all" || search.trim().length > 0;

  return (
    <div className="flex flex-1 flex-col gap-5 p-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as StatusFilter)}
        >
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="all">
              All <span className="font-mono text-[11px]">({totalCount})</span>
            </TabsTrigger>
            <TabsTrigger value="reviewed">Reviewed</TabsTrigger>
            <TabsTrigger value="processing">Reviewing</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="rate_limited">Rate limited</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative w-full lg:max-w-xs">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search PRs, #number, repo…"
            aria-label="Search pull requests"
            className="pl-8 pr-8"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search ? (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground"
            >
              <XIcon className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {filteredRepos.length === 0 ? (
        <DashboardEmptyState
          icon={GitPullRequestIcon}
          title="No matching pull requests"
          description="Try adjusting your status tab or search term."
          action={
            hasFilters ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setStatusFilter("all");
                  setSearch("");
                }}
              >
                Clear filters
              </Button>
            ) : null
          }
        />
      ) : (
        <div className="flex flex-col gap-4">
          {filteredRepos.map((repo) => (
            <RepoCard key={repo.repoFullName} repo={repo} />
          ))}
        </div>
      )}
    </div>
  );
}
