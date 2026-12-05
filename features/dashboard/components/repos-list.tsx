/**
 * Interactive repositories table with infinite scroll, visibility filters,
 * search, and codebase sync controls.
 */

"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import {
  AlertTriangleIcon,
  FolderGit2Icon,
  LockIcon,
  RotateCcwIcon,
  SearchIcon,
  StarIcon,
  UnlockIcon,
  XIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardEmptyState } from "@/features/dashboard/components/dashboard-empty-state";
import { ReposTableSkeleton } from "@/features/dashboard/components/repos-table-skeleton";
import { statusBadge } from "@/features/dashboard/lib/status-styles";
import type { DashboardRepo } from "@/features/dashboard/lib/types";
import { githubReposInfiniteQuery } from "@/features/github/lib/repos-query";
import { SyncRepoButton } from "@/features/repo-sync/components/sync-repo-button";
import { repoSyncStatusesQuery } from "@/features/repo-sync/lib/sync-status-query";
import type { RepoSyncStatus } from "@/features/repo-sync/types/repo-sync";

/** Tab filter values matching repository visibility or "all". */
type RepoFilter = "all" | "public" | "private";

function doesRepoMatchFilter(
  repo: DashboardRepo,
  filter: RepoFilter
): boolean {
  if (filter === "all") {
    return true;
  }

  return repo.visibility === filter;
}

function doesRepoMatchSearch(repo: DashboardRepo, search: string): boolean {
  const query = search.trim().toLowerCase();
  if (!query) {
    return true;
  }
  return repo.fullName.toLowerCase().includes(query);
}

function sortByLatestUpdated(repos: DashboardRepo[]): DashboardRepo[] {
  return [...repos].sort((a, b) => {
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
}

function getVisibilityBadgeTone(
  visibility: DashboardRepo["visibility"]
): "info" | "warning" {
  if (visibility === "public") {
    return "info";
  }

  return "warning";
}

function VisibilityIcon({
  visibility,
}: {
  visibility: DashboardRepo["visibility"];
}) {
  if (visibility === "private") {
    return <LockIcon className="size-3" />;
  }

  return <UnlockIcon className="size-3" />;
}

function getSyncBadge(status: RepoSyncStatus | null) {
  if (status === "synced") {
    return { label: "Indexed", tone: "success" as const };
  }

  if (status === "syncing" || status === "pending") {
    return { label: "Syncing", tone: "info" as const };
  }

  if (status === "failed") {
    return { label: "Sync failed", tone: "danger" as const };
  }

  return null;
}

function LoadMoreMessage({
  isFetchingNextPage,
  hasNextPage,
  loadedCount,
  totalCount,
}: {
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  loadedCount: number;
  totalCount: number;
}) {
  if (isFetchingNextPage) {
    return <>Loading more repositories…</>;
  }

  if (hasNextPage) {
    return (
      <>
        Showing {loadedCount} of {totalCount} repositories
      </>
    );
  }

  if (loadedCount > 0) {
    return <>All {loadedCount} repositories loaded</>;
  }

  return null;
}

function RepoRow({
  repo,
  syncStatus,
}: {
  repo: DashboardRepo;
  syncStatus: RepoSyncStatus | null;
}) {
  const badgeTone = getVisibilityBadgeTone(repo.visibility);
  const language = repo.language ?? "—";
  const syncBadge = getSyncBadge(syncStatus);

  return (
    <TableRow>
      <TableCell>
        <div className="flex max-w-44 flex-col gap-0.5 sm:max-w-xs">
          <span className="truncate font-medium text-foreground">{repo.name}</span>
          <span className="truncate font-mono text-[11px] text-muted-foreground">
            {repo.fullName}
          </span>
        </div>
      </TableCell>
      <TableCell>
        <span className={statusBadge(badgeTone, "gap-1")}>
          <VisibilityIcon visibility={repo.visibility} />
          {repo.visibility}
        </span>
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <span className="rounded-sm border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
          {repo.defaultBranch}
        </span>
      </TableCell>
      <TableCell className="hidden sm:table-cell text-muted-foreground">
        {language}
      </TableCell>
      <TableCell className="hidden sm:table-cell text-right">
        <span className="inline-flex items-center justify-end gap-1 font-mono text-muted-foreground tabular-nums">
          <StarIcon className="size-3 text-warning" />
          {repo.stars}
        </span>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-right text-muted-foreground">
        {formatDistanceToNow(new Date(repo.updatedAt), { addSuffix: true })}
      </TableCell>
      <TableCell className="text-right">
        <div className="inline-flex items-center justify-end gap-2">
          {syncBadge ? (
            <span className={statusBadge(syncBadge.tone, "hidden xl:inline-flex")}>
              {syncBadge.label}
            </span>
          ) : null}
          <SyncRepoButton
            repoFullName={repo.fullName}
            branch={repo.defaultBranch}
            syncStatus={syncStatus}
          />
        </div>
      </TableCell>
    </TableRow>
  );
}

/**
 * Main repositories list with tabs, search, table, skeletons, and error recovery.
 */
export function ReposList() {
  const [filter, setFilter] = useState<RepoFilter>("all");
  const [search, setSearch] = useState("");
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    isError,
    refetch,
  } = useInfiniteQuery(githubReposInfiniteQuery);
  const { data: syncStatuses } = useQuery(repoSyncStatusesQuery);

  const showLoading = isPending && !data;

  const repos = useMemo(() => {
    if (!data) {
      return [];
    }

    const loadedRepos = data.pages.flatMap((page) => page.repos);
    return sortByLatestUpdated(loadedRepos);
  }, [data]);

  const totalCount = data?.pages[0]?.totalCount ?? 0;

  const filteredRepos = useMemo(() => {
    return repos.filter((repo) => {
      const matchesFilter = doesRepoMatchFilter(repo, filter);
      const matchesSearch = doesRepoMatchSearch(repo, search);
      return matchesFilter && matchesSearch;
    });
  }, [repos, filter, search]);

  const counts = {
    all: totalCount,
    public: repos.filter((repo) => repo.visibility === "public").length,
    private: repos.filter((repo) => repo.visibility === "private").length,
  };

  useEffect(() => {
    const element = loadMoreRef.current;

    if (!element || !hasNextPage || isFetchingNextPage) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          fetchNextPage();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const hasActiveFilters = filter !== "all" || search.trim().length > 0;

  return (
    <div className="flex flex-1 flex-col gap-4 p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as RepoFilter)}
        >
          <TabsList>
            <TabsTrigger value="all">
              All <span className="font-mono text-[11px]">({counts.all})</span>
            </TabsTrigger>
            <TabsTrigger value="public">
              Public <span className="font-mono text-[11px]">({counts.public})</span>
            </TabsTrigger>
            <TabsTrigger value="private">
              Private <span className="font-mono text-[11px]">({counts.private})</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative w-full sm:max-w-xs">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Filter by owner/repo…"
            aria-label="Filter repositories"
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

      {isError ? (
        <Alert variant="destructive">
          <AlertTriangleIcon />
          <AlertTitle>Could not load GitHub repositories</AlertTitle>
          <AlertDescription>
            Check your GitHub App permissions or network connection and try again.
          </AlertDescription>
          <AlertAction>
            <Button variant="outline" size="xs" onClick={() => refetch()}>
              <RotateCcwIcon className="size-3" />
              Retry
            </Button>
          </AlertAction>
        </Alert>
      ) : null}

      {!showLoading && !isError && filteredRepos.length === 0 ? (
        <DashboardEmptyState
          icon={FolderGit2Icon}
          title={
            hasActiveFilters
              ? "No matching repositories"
              : "No repositories available"
          }
          description={
            hasActiveFilters
              ? "Try clearing your search query or switching visibility tabs."
              : "Grant the PreMerge GitHub App access to at least one repository in your GitHub settings."
          }
          action={
            hasActiveFilters ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFilter("all");
                  setSearch("");
                }}
              >
                Reset filters
              </Button>
            ) : null
          }
        />
      ) : (
        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-2xs">
          <Table>
            <TableHeader className="bg-muted/35">
              <TableRow className="hover:bg-transparent">
                <TableHead>Repository</TableHead>
                <TableHead>Visibility</TableHead>
                <TableHead className="hidden md:table-cell">Branch</TableHead>
                <TableHead className="hidden sm:table-cell">Language</TableHead>
                <TableHead className="hidden sm:table-cell text-right">
                  Stars
                </TableHead>
                <TableHead className="hidden lg:table-cell text-right">
                  Updated
                </TableHead>
                <TableHead className="text-right">Codebase sync</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {showLoading ? (
                <ReposTableSkeleton />
              ) : (
                filteredRepos.map((repo) => (
                  <RepoRow
                    key={repo.id}
                    repo={repo}
                    syncStatus={
                      syncStatuses
                        ? syncStatuses[repo.fullName] ?? null
                        : repo.syncStatus ?? null
                    }
                  />
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <div
        ref={loadMoreRef}
        className="py-1 text-center font-mono text-xs text-muted-foreground"
      >
        <LoadMoreMessage
          isFetchingNextPage={isFetchingNextPage}
          hasNextPage={hasNextPage ?? false}
          loadedCount={repos.length}
          totalCount={totalCount}
        />
      </div>
    </div>
  );
}
