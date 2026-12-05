/**
 * Dashboard Overview page (`/dashboard`).
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { OverviewContent } from "@/features/dashboard/components/overview-content";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { getOverview } from "@/features/overview/server/get-overview";
import { requireAuth } from "@/lib/auth-session";

export const metadata: Metadata = {
  title: "Overview · Dashboard",
};

export default async function DashboardOverviewPage() {
  const session = await requireAuth();
  const overview = await getOverview(session.user.id);

  return (
    <>
      <DashboardHeader
        title="Overview"
        description="Summary of your AI pull request reviews, quota usage, and connected repositories."
        actions={
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href={DASHBOARD_ROUTES.pullRequests} />}
          >
            Pull Requests
            <ArrowRightIcon className="size-3.5" />
          </Button>
        }
      />
      <OverviewContent overview={overview} />
    </>
  );
}
