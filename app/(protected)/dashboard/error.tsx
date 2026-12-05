/**
 * Dashboard route error boundary.
 *
 * Catches unexpected rendering or server-loader failures inside `/dashboard/*`
 * and provides a recovery action without breaking the sidebar shell.
 */

"use client";

import Link from "next/link";
import { AlertTriangleIcon, RotateCcwIcon } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";

type DashboardErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function DashboardError({ error, reset }: DashboardErrorProps) {
  return (
    <>
      <DashboardHeader
        title="Something went wrong"
        description="An unexpected error occurred while loading this workspace view."
        breadcrumbLabel="Error"
      />
      <div className="flex flex-1 flex-col items-center justify-center p-6">
        <div className="w-full max-w-lg space-y-4">
          <Alert variant="destructive">
            <AlertTriangleIcon />
            <AlertTitle>Unable to load dashboard data</AlertTitle>
            <AlertDescription>
              {error.message ||
                "We hit a temporary problem fetching this page. Please retry or return to Overview."}
            </AlertDescription>
          </Alert>
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={reset}>
              <RotateCcwIcon className="size-3.5" />
              Try again
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={DASHBOARD_ROUTES.overview} />}
            >
              Back to Overview
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
