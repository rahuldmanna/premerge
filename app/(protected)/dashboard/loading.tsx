/**
 * Route-level loading skeleton for dashboard pages.
 */

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex h-13 items-center justify-between border-b border-border/80 px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <Skeleton className="size-7" />
          <Skeleton className="h-4 w-32" />
        </div>
        <Skeleton className="size-8" />
      </div>

      <div className="border-b border-border/60 bg-muted/15 px-6 py-4">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="mt-2 h-3.5 w-72" />
      </div>

      <div className="flex flex-1 flex-col gap-6 p-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <Skeleton className="h-3.5 w-24" />
              </CardHeader>
              <CardContent className="space-y-2">
                <Skeleton className="h-7 w-20" />
                <Skeleton className="h-3 w-36" />
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader className="space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3.5 w-60" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-44 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
