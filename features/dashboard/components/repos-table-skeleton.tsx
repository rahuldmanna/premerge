/**
 * Loading skeleton rows for the Repositories table.
 */

import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";

const SKELETON_ROW_COUNT = 6;

export function ReposTableSkeleton() {
  return (
    <>
      {Array.from({ length: SKELETON_ROW_COUNT }).map((_, index) => (
        <TableRow key={index}>
          <TableCell>
            <div className="space-y-1.5 py-0.5">
              <Skeleton className="h-3.5 w-32" />
              <Skeleton className="h-3 w-48" />
            </div>
          </TableCell>
          <TableCell>
            <Skeleton className="h-5 w-16" />
          </TableCell>
          <TableCell className="hidden md:table-cell">
            <Skeleton className="h-3.5 w-16" />
          </TableCell>
          <TableCell className="hidden sm:table-cell">
            <Skeleton className="h-3.5 w-20" />
          </TableCell>
          <TableCell className="hidden sm:table-cell text-right">
            <Skeleton className="ml-auto h-3.5 w-10" />
          </TableCell>
          <TableCell className="hidden lg:table-cell text-right">
            <Skeleton className="ml-auto h-3.5 w-20" />
          </TableCell>
          <TableCell className="text-right">
            <Skeleton className="ml-auto h-7 w-20" />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}
