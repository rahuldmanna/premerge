import { getUserInstallationId } from "@/features/github/server/installation";
import {
  failStaleRepoSyncs,
  getRepoSyncStatuses,
} from "@/features/repo-sync/server/sync-status";
import { getServerSession } from "@/lib/auth-session";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const installationId = await getUserInstallationId(session.user.id);

  if (!installationId) {
    return NextResponse.json(
      { error: "GitHub App not connected" },
      { status: 400 }
    );
  }

  await failStaleRepoSyncs(installationId);
  const statuses = await getRepoSyncStatuses(installationId);

  return NextResponse.json(statuses, {
    headers: { "Cache-Control": "no-store" },
  });
}
