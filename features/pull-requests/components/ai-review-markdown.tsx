/**
 * Renders AI-generated review text as formatted Markdown with severity summary
 * indicators and styled code blocks.
 */

"use client";

import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";
import "streamdown/styles.css";
import {
  AlertOctagonIcon,
  AlertTriangleIcon,
  CheckCircle2Icon,
  SparklesIcon,
} from "lucide-react";

import { statusBadge } from "@/features/dashboard/lib/status-styles";

type ReviewSignals = {
  hasIssues: boolean;
  hasSuggestions: boolean;
  hasPositives: boolean;
};

function detectReviewSignals(review: string): ReviewSignals {
  const normalized = review.toLowerCase();

  return {
    hasIssues:
      normalized.includes("### 🚨 issues") ||
      normalized.includes("## issues") ||
      normalized.includes("### issues"),
    hasSuggestions:
      normalized.includes("### ⚠️ suggestions") ||
      normalized.includes("## suggestions") ||
      normalized.includes("### suggestions"),
    hasPositives:
      normalized.includes("what looks good") ||
      normalized.includes("looks clean"),
  };
}

function ReviewSignalsBar({ review }: { review: string }) {
  const signals = detectReviewSignals(review);

  if (!signals.hasIssues && !signals.hasSuggestions && !signals.hasPositives) {
    return (
      <div className="mb-4 flex flex-wrap items-center gap-2 border-b border-border/70 pb-3">
        <span className={statusBadge("info", "gap-1.5 normal-case")}>
          <SparklesIcon className="size-3" />
          AI review summary
        </span>
      </div>
    );
  }

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 border-b border-border/70 pb-3">
      {signals.hasIssues ? (
        <span className={statusBadge("danger", "gap-1.5 normal-case")}>
          <AlertOctagonIcon className="size-3" />
          Issues flagged
        </span>
      ) : null}
      {signals.hasSuggestions ? (
        <span className={statusBadge("warning", "gap-1.5 normal-case")}>
          <AlertTriangleIcon className="size-3" />
          Suggestions included
        </span>
      ) : null}
      {signals.hasPositives ? (
        <span className={statusBadge("success", "gap-1.5 normal-case")}>
          <CheckCircle2Icon className="size-3" />
          Highlights noted
        </span>
      ) : null}
    </div>
  );
}

/**
 * Displays an AI review comment with severity chips, prose hierarchy, and
 * syntax-highlighted code blocks.
 */
export function AiReviewMarkdown({
  review,
  showSignals = true,
}: {
  review: string;
  showSignals?: boolean;
}) {
  return (
    <div>
      {showSignals ? <ReviewSignalsBar review={review} /> : null}
      <Streamdown plugins={{ code }} className="premerge-markdown text-sm">
        {review}
      </Streamdown>
    </div>
  );
}
