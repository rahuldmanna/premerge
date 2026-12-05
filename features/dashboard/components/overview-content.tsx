/**
 * Dashboard Overview page body — stat cards, connect banner, activity chart,
 * and recent PR reviews feed.
 */

import type { ComponentType } from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  FolderGit2Icon,
  GitPullRequestIcon,
  SparklesIcon,
} from "lucide-react";

import { GithubIcon } from "@/features/dashboard/components/icons/github-icon";
import { DashboardEmptyState } from "@/features/dashboard/components/dashboard-empty-state";
import { ReviewActivityChart } from "@/features/dashboard/components/review-activity-chart";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { statusBadge } from "@/features/dashboard/lib/status-styles";
import type {
  OverviewActivityItem,
  OverviewData,
  OverviewRepoSummary,
} from "@/features/overview/types/overview";
import { PLAN_DETAILS } from "@/features/settings/lib/plan-details";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

/** Maps activity status values to badge label and color tone. */
const ACTIVITY_STATUS = {
  approved: { label: "Reviewed", tone: "success" as const },
  changes_requested: { label: "Changes requested", tone: "warning" as const },
  rate_limited: { label: "Rate limited", tone: "danger" as const },
};

function getRepoDescription(repos: OverviewRepoSummary): string {
  if (repos.totalCount === 0) {
    return "No repositories selected for the app";
  }

  if (repos.hasMorePages) {
    return `${repos.totalCount} repositories connected`;
  }

  return `${repos.publicCount} public · ${repos.privateCount} private`;
}

function getGithubStat(installation: OverviewData["installation"]) {
  if (!installation.connected) {
    return {
      value: "Disconnected",
      description: "Install the GitHub App to begin",
      tone: "neutral" as const,
    };
  }

  const account = installation.accountLogin
    ? `@${installation.accountLogin}`
    : "Installation active";

  return {
    value: "Connected",
    description: account,
    tone: "success" as const,
  };
}

function getRepositoriesStat(repos: OverviewRepoSummary | null) {
  if (!repos) {
    return {
      value: "—",
      description: "Connect GitHub App first",
      tone: "neutral" as const,
    };
  }

  return {
    value: String(repos.totalCount),
    description: getRepoDescription(repos),
    tone: "info" as const,
  };
}

function getReviewsStat(overview: OverviewData) {
  if (overview.reviewsLimit === null) {
    return {
      value: String(overview.reviewsUsed),
      description: "Unlimited reviews on Pro",
      usagePercent: null,
    };
  }

  const usagePercent = Math.min(
    100,
    Math.round((overview.reviewsUsed / overview.reviewsLimit) * 100)
  );

  return {
    value: `${overview.reviewsUsed} / ${overview.reviewsLimit}`,
    description: "Monthly free tier quota",
    usagePercent,
  };
}

type StatCardConfig = {
  title: string;
  value: string;
  description: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  tone: "success" | "info" | "primary" | "neutral";
  usagePercent?: number | null;
};

function buildStats(overview: OverviewData): StatCardConfig[] {
  const repoStat = getRepositoriesStat(overview.repos);
  const githubStat = getGithubStat(overview.installation);
  const planLabel = PLAN_DETAILS[overview.plan].label;
  const reviewsStat = getReviewsStat(overview);

  return [
    {
      title: "Repositories",
      value: repoStat.value,
      description: repoStat.description,
      href: DASHBOARD_ROUTES.repos,
      icon: FolderGit2Icon,
      tone: repoStat.tone,
    },
    {
      title: "Reviews this month",
      value: reviewsStat.value,
      description: reviewsStat.description,
      href: DASHBOARD_ROUTES.pullRequests,
      icon: GitPullRequestIcon,
      tone: "primary",
      usagePercent: reviewsStat.usagePercent,
    },
    {
      title: "GitHub App",
      value: githubStat.value,
      description: githubStat.description,
      href: DASHBOARD_ROUTES.github,
      icon: GithubIcon,
      tone: githubStat.tone,
    },
    {
      title: "Current plan",
      value: planLabel,
      description:
        overview.plan === "pro"
          ? "Unlimited PR reviews active"
          : "Manage plan & usage",
      href: DASHBOARD_ROUTES.settings,
      icon: SparklesIcon,
      tone: overview.plan === "pro" ? "success" : "neutral",
    },
  ];
}

const STAT_ICON_STYLES = {
  success: "border-success/25 bg-success/10 text-success",
  info: "border-info/25 bg-info/10 text-info",
  primary: "border-primary/25 bg-primary/10 text-primary",
  neutral: "border-border bg-muted text-muted-foreground",
} as const;

/**
 * Prominent onboarding banner shown when GitHub App is not connected.
 */
function ConnectGithubBanner() {
  return (
    <Card className="border-primary/30 bg-primary/5">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            Setup required
          </div>
          <CardTitle className="text-base font-semibold">
            Connect GitHub to start reviewing pull requests
          </CardTitle>
          <CardDescription>
            Install the PreMerge GitHub App on your account or organization to
            sync repositories and receive automated PR comments.
          </CardDescription>
        </div>
        <Button
          nativeButton={false}
          render={<Link href={DASHBOARD_ROUTES.github} />}
          className="shrink-0"
        >
          <GithubIcon className="size-4" />
          Install GitHub App
          <ArrowRightIcon className="size-3.5" />
        </Button>
      </CardHeader>
    </Card>
  );
}

/**
 * Renders the recent reviews list linking to each PR detail page.
 */
function ActivityList({ items }: { items: OverviewActivityItem[] }) {
  if (items.length === 0) {
    return (
      <DashboardEmptyState
        icon={GitPullRequestIcon}
        title="No reviews yet"
        description="Once a pull request is opened on a connected repository, PreMerge reviews will appear here."
        className="min-h-56"
      />
    );
  }

  return (
    <div className="divide-y divide-border/70">
      {items.map((item) => {
        const config = ACTIVITY_STATUS[item.status];

        return (
          <Link
            key={item.id}
            href={`${DASHBOARD_ROUTES.pullRequests}/${item.id}`}
            className="group flex items-center justify-between gap-3 py-3 transition-colors first:pt-0 last:pb-0 hover:bg-muted/30 sm:px-2 sm:-mx-2 sm:rounded-md"
          >
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="truncate text-xs font-medium text-foreground group-hover:text-primary">
                  {item.repoFullName}
                </span>
                <span className="shrink-0 rounded-sm border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  {item.prNumber}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                {formatDistanceToNow(new Date(item.reviewedAt), {
                  addSuffix: true,
                })}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className={statusBadge(config.tone)}>{config.label}</span>
              <ArrowUpRightIcon className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

type OverviewContentProps = {
  overview: OverviewData;
};

/**
 * Main Overview page content — stat grid, setup banner, chart, and feed.
 */
export function OverviewContent({ overview }: OverviewContentProps) {
  const stats = buildStats(overview);
  const showConnectBanner = !overview.installation.connected;

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      {showConnectBanner ? <ConnectGithubBanner /> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.title}
            href={stat.href}
            className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Card className="h-full transition-colors group-hover:border-primary/40">
              <CardHeader className="flex flex-row items-center justify-between pb-1">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-md border",
                    STAT_ICON_STYLES[stat.tone]
                  )}
                >
                  <stat.icon className="size-3.5" />
                </span>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                  {stat.value}
                </p>
                {typeof stat.usagePercent === "number" ? (
                  <Progress value={stat.usagePercent} aria-label="Monthly quota" />
                ) : null}
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span className="truncate">{stat.description}</span>
                  <ArrowUpRightIcon className="size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <div className="min-w-0 xl:col-span-3">
          <ReviewActivityChart items={overview.recentActivity} />
        </div>

        <Card className="flex min-w-0 flex-col xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-2 border-b border-border/60">
            <div>
              <CardTitle className="text-sm font-semibold">Recent reviews</CardTitle>
              <CardDescription>
                Latest automated PR feedback.
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="xs"
              nativeButton={false}
              render={<Link href={DASHBOARD_ROUTES.pullRequests} />}
            >
              View all
              <ArrowRightIcon className="size-3" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 pt-2">
            <ActivityList items={overview.recentActivity} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
