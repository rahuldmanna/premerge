/**
 * Reads repository sync status for the dashboard.
 *
 * When listing GitHub repos in the UI, we batch-fetch `RepoSync` rows so each
 * card can show whether codebase indexing is pending, in progress, or ready
 * for richer PR reviews.
 */
import { prisma } from "@/lib/db";
import type { RepoSyncStatus } from "@/features/repo-sync/types/repo-sync";

const STALE_SYNC_THRESHOLD_MS = 30 * 60 * 1000;

function isRepoSyncStatus(status: string): status is RepoSyncStatus {
  return (
    status === "pending" ||
    status === "syncing" ||
    status === "synced" ||
    status === "failed"
  );
}

/**
 * Marks jobs with no status update for 30 minutes as failed so they can be
 * retried instead of remaining stuck as pending or syncing indefinitely.
 */
export async function failStaleRepoSyncs(installationId: number) {
  const staleBefore = new Date(Date.now() - STALE_SYNC_THRESHOLD_MS);

  await prisma.repoSync.updateMany({
    where: {
      installationId,
      status: { in: ["pending", "syncing"] },
      updatedAt: { lt: staleBefore },
    },
    data: { status: "failed" },
  });
}

/**
 * Loads sync status for one installation, optionally limited to repositories.
 *
 * Repos without a `RepoSync` row are omitted from the result — the UI treats
 * missing keys as "never synced".
 *
 * @param installationId - GitHub App installation whose statuses are visible
 * @param repoFullNames - Optional list of `owner/repo` strings to look up
 * @returns Map of `repoFullName` to its repository sync status
 */
export async function getRepoSyncStatuses(
  installationId: number,
  repoFullNames?: string[]
): Promise<Record<string, RepoSyncStatus>> {
  const syncs = await prisma.repoSync.findMany({
    where: {
      installationId,
      ...(repoFullNames ? { repoFullName: { in: repoFullNames } } : {}),
    },
    select: { repoFullName: true, status: true },
  });

  const statusByRepo: Record<string, RepoSyncStatus> = {};

  for (const sync of syncs) {
    if (!isRepoSyncStatus(sync.status)) {
      throw new Error(
        `Unknown repository sync status "${sync.status}" for ${sync.repoFullName}.`
      );
    }

    statusByRepo[sync.repoFullName] = sync.status;
  }

  return statusByRepo;
}
