import { queryOptions } from "@tanstack/react-query";

import type { RepoSyncStatus } from "@/features/repo-sync/types/repo-sync";
import { githubRepoKeys } from "@/features/github/lib/query-keys";

const SYNC_STATUS_POLL_INTERVAL = 3_000;

async function fetchRepoSyncStatuses(): Promise<
  Record<string, RepoSyncStatus>
> {
  const response = await fetch("/api/github/repos/sync-status", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load repository sync statuses");
  }

  return response.json();
}

function hasActiveSync(statuses: Record<string, RepoSyncStatus>) {
  return Object.values(statuses).some(
    (status) => status === "pending" || status === "syncing"
  );
}

export const repoSyncStatusesQuery = queryOptions({
  queryKey: githubRepoKeys.syncStatuses(),
  queryFn: fetchRepoSyncStatuses,
  staleTime: 0,
  refetchInterval: (query) =>
    query.state.data && hasActiveSync(query.state.data)
      ? SYNC_STATUS_POLL_INTERVAL
      : false,
});
