/**
 * Route-aware breadcrumbs for the sticky dashboard top bar.
 *
 * Maps known `/dashboard/*` segments to readable titles and supports an
 * optional leaf label (e.g. `PR #42`) for dynamic detail pages.
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const SEGMENT_LABELS: Record<string, string> = {
  dashboard: "Overview",
  repos: "Repositories",
  "pull-requests": "Pull Requests",
  github: "GitHub App",
  settings: "Settings",
};

type Crumb = {
  label: string;
  href: string;
};

function buildCrumbs(pathname: string, leafLabel?: string): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length <= 1) {
    return [{ label: "Overview", href: DASHBOARD_ROUTES.overview }];
  }

  const crumbs: Crumb[] = [
    { label: "Dashboard", href: DASHBOARD_ROUTES.overview },
  ];

  let currentPath = "";
  for (let index = 0; index < segments.length; index++) {
    const segment = segments[index];
    currentPath += `/${segment}`;

    if (segment === "dashboard") {
      continue;
    }

    const isLast = index === segments.length - 1;
    const mappedLabel = SEGMENT_LABELS[segment];

    if (isLast && leafLabel) {
      crumbs.push({ label: leafLabel, href: currentPath });
      continue;
    }

    crumbs.push({
      label: mappedLabel ?? segment,
      href: currentPath,
    });
  }

  return crumbs;
}

type DashboardBreadcrumbsProps = {
  /** Overrides the final segment label (e.g. `"PR #42"` on PR detail). */
  leafLabel?: string;
};

/**
 * Renders accessible breadcrumb navigation derived from the current URL.
 */
export function DashboardBreadcrumbs({ leafLabel }: DashboardBreadcrumbsProps) {
  const pathname = usePathname();
  const crumbs = buildCrumbs(pathname, leafLabel);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;

          return (
            <Fragment key={crumb.href}>
              {index > 0 ? <BreadcrumbSeparator /> : null}
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className="max-w-44 truncate font-medium sm:max-w-xs">
                    {crumb.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    render={<Link href={crumb.href} />}
                    className="hidden sm:inline-flex"
                  >
                    {crumb.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
