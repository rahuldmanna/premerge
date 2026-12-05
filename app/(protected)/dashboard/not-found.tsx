/**
 * Dashboard 404 screen for missing PR reviews or unknown routes.
 */

import Link from "next/link";
import { FileQuestionIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DashboardEmptyState } from "@/features/dashboard/components/dashboard-empty-state";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";

export default function DashboardNotFound() {
  return (
    <>
      <DashboardHeader
        title="Page not found"
        description="The requested pull request or dashboard resource does not exist."
        breadcrumbLabel="Not found"
      />
      <div className="flex flex-1 p-6">
        <DashboardEmptyState
          icon={FileQuestionIcon}
          title="Resource not found"
          description="This pull request review may have been removed or belongs to a different GitHub installation."
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Button
                nativeButton={false}
                render={<Link href={DASHBOARD_ROUTES.pullRequests} />}
              >
                View Pull Requests
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href={DASHBOARD_ROUTES.overview} />}
              >
                Back to Overview
              </Button>
            </div>
          }
        />
      </div>
    </>
  );
}
