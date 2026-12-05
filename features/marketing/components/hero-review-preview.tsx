/**
 * Interactive-style PR diff and AI review preview card for the landing hero.
 */

import {
  AlertOctagonIcon,
  AlertTriangleIcon,
  BotIcon,
  CheckCircle2Icon,
  GitBranchIcon,
  GitPullRequestIcon,
} from "lucide-react";

import { statusBadge } from "@/features/dashboard/lib/status-styles";
import {
  MOCK_PR_PREVIEW,
  type MockDiffLine,
  type MockReviewFinding,
} from "@/features/marketing/lib/mock-review";
import { cn } from "@/lib/utils";

function getDiffLineClass(type: MockDiffLine["type"]) {
  if (type === "added") {
    return "bg-success/10 text-foreground";
  }

  if (type === "removed") {
    return "bg-destructive/10 text-muted-foreground";
  }

  return "text-muted-foreground";
}

function getDiffPrefix(type: MockDiffLine["type"]) {
  if (type === "added") {
    return { symbol: "+", className: "text-success" };
  }

  if (type === "removed") {
    return { symbol: "−", className: "text-destructive" };
  }

  return { symbol: " ", className: "text-muted-foreground/60" };
}

const FINDING_STYLES = {
  issue: {
    container: "border-destructive/25 bg-destructive/5",
    tone: "danger" as const,
    icon: AlertOctagonIcon,
  },
  suggestion: {
    container: "border-warning/25 bg-warning/5",
    tone: "warning" as const,
    icon: AlertTriangleIcon,
  },
  good: {
    container: "border-success/25 bg-success/5",
    tone: "success" as const,
    icon: CheckCircle2Icon,
  },
} as const;

function FindingCard({ finding }: { finding: MockReviewFinding }) {
  const style = FINDING_STYLES[finding.severity];
  const Icon = style.icon;

  return (
    <div className={cn("rounded-md border p-3", style.container)}>
      <div className="flex flex-wrap items-center gap-2">
        <span className={statusBadge(style.tone, "gap-1 normal-case")}>
          <Icon className="size-3" />
          {finding.label}
        </span>
        <span className="text-xs font-medium text-foreground">
          {finding.title}
        </span>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        {finding.body}
      </p>
    </div>
  );
}

export function HeroReviewPreview() {
  return (
    <div
      aria-label="Example PreMerge AI pull request review"
      className="relative overflow-hidden rounded-xl border border-border bg-card shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/35 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <GitPullRequestIcon className="size-4 shrink-0 text-primary" />
          <span className="truncate font-mono text-xs font-medium text-foreground">
            {MOCK_PR_PREVIEW.repo}#{MOCK_PR_PREVIEW.prNumber}
          </span>
        </div>
        <span className={statusBadge("success", "font-mono normal-case")}>
          {MOCK_PR_PREVIEW.status}
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div>
          <p className="text-sm font-semibold text-foreground">
            {MOCK_PR_PREVIEW.title}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1 rounded-sm border border-border bg-muted/60 px-1.5 py-0.5">
              <GitBranchIcon className="size-3" />
              {MOCK_PR_PREVIEW.headBranch}
            </span>
            <span>→</span>
            <span className="rounded-sm border border-border bg-muted/60 px-1.5 py-0.5">
              {MOCK_PR_PREVIEW.baseBranch}
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-md border border-border bg-muted/30">
          <div className="border-b border-border/80 bg-muted/50 px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
            {MOCK_PR_PREVIEW.filePath}
          </div>
          <div className="overflow-x-auto py-1.5 font-mono text-[11px] leading-6">
            {MOCK_PR_PREVIEW.diffLines.map((line) => {
              const prefix = getDiffPrefix(line.type);

              return (
                <div
                  key={line.lineNumber}
                  className={cn(
                    "flex items-center gap-3 px-3 whitespace-pre",
                    getDiffLineClass(line.type)
                  )}
                >
                  <span className="w-5 shrink-0 select-none text-right text-muted-foreground/60 tabular-nums">
                    {line.lineNumber}
                  </span>
                  <span className={cn("w-3 shrink-0 select-none", prefix.className)}>
                    {prefix.symbol}
                  </span>
                  <span>{line.code}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <BotIcon className="size-3.5 text-primary" />
              PreMerge AI Feedback
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              Posted to GitHub PR
            </span>
          </div>

          <div className="space-y-2">
            {MOCK_PR_PREVIEW.findings.map((finding) => (
              <FindingCard key={finding.title} finding={finding} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
