/**
 * Review activity bar chart for the dashboard Overview page.
 *
 * Aggregates `recentActivity` items by day using Recharts via shadcn's
 * `ChartContainer` so light/dark theme tokens apply automatically.
 */

"use client";

import { format } from "date-fns";
import { BarChart3Icon } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import type { OverviewActivityItem } from "@/features/overview/types/overview";
import { DashboardEmptyState } from "@/features/dashboard/components/dashboard-empty-state";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

type DailyActivityPoint = {
  dateKey: string;
  label: string;
  approved: number;
  rateLimited: number;
};

const CHART_CONFIG = {
  approved: {
    label: "Reviewed",
    color: "var(--chart-1)",
  },
  rateLimited: {
    label: "Rate limited",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig;

function buildDailySeries(items: OverviewActivityItem[]): DailyActivityPoint[] {
  const buckets = new Map<string, DailyActivityPoint>();

  // Sort oldest-to-newest so the time axis reads left-to-right
  const sorted = [...items].sort(
    (a, b) => new Date(a.reviewedAt).getTime() - new Date(b.reviewedAt).getTime()
  );

  for (const item of sorted) {
    const parsedDate = new Date(item.reviewedAt);
    const dateKey = format(parsedDate, "yyyy-MM-dd");
    const label = format(parsedDate, "MMM d");

    let point = buckets.get(dateKey);
    if (!point) {
      point = { dateKey, label, approved: 0, rateLimited: 0 };
      buckets.set(dateKey, point);
    }

    if (item.status === "rate_limited") {
      point.rateLimited += 1;
      continue;
    }

    point.approved += 1;
  }

  return Array.from(buckets.values());
}

type ReviewActivityChartProps = {
  items: OverviewActivityItem[];
};

/**
 * Renders a stacked daily review activity chart from recent PR reviews.
 */
export function ReviewActivityChart({ items }: ReviewActivityChartProps) {
  const data = buildDailySeries(items);

  return (
    <Card className="flex flex-col">
      <CardHeader className="border-b border-border/60">
        <CardTitle className="text-sm font-semibold">Review activity</CardTitle>
        <CardDescription>
          Daily pull request review volume across your recent activity.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-center pt-4">
        {data.length === 0 ? (
          <DashboardEmptyState
            icon={BarChart3Icon}
            title="No review metrics yet"
            description="Open a pull request on a connected repository to visualize review volume over time."
            className="min-h-56"
          />
        ) : (
          <ChartContainer config={CHART_CONFIG} className="h-64 w-full aspect-auto">
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar
                dataKey="approved"
                stackId="reviews"
                fill="var(--color-approved)"
                radius={[4, 4, 0, 0]}
                maxBarSize={36}
              />
              <Bar
                dataKey="rateLimited"
                stackId="reviews"
                fill="var(--color-rateLimited)"
                radius={[4, 4, 0, 0]}
                maxBarSize={36}
              />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
