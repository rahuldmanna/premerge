/**
 * Six-card developer feature grid on the landing page.
 */

import {
  ActivityIcon,
  DatabaseZapIcon,
  FolderSyncIcon,
  LayersIcon,
  ShieldAlertIcon,
  WebhookIcon,
} from "lucide-react";

const FEATURES = [
  {
    icon: WebhookIcon,
    title: "Automatic PR webhooks",
    description:
      "Runs reliably via Inngest background workers on opened, synchronize, and reopened GitHub PR events.",
  },
  {
    icon: DatabaseZapIcon,
    title: "Semantic diff retrieval",
    description:
      "Chunks changed files and indexes them in Pinecone so reviews focus on the highest-signal code paths.",
  },
  {
    icon: FolderSyncIcon,
    title: "Optional codebase sync",
    description:
      "Index an entire repository branch so reviews understand callers, schemas, and helpers outside the PR diff.",
  },
  {
    icon: ShieldAlertIcon,
    title: "Severity-ranked feedback",
    description:
      "Separates blocking issues, non-blocking suggestions, and clean highlights across correctness, security, and performance.",
  },
  {
    icon: ActivityIcon,
    title: "Unified review dashboard",
    description:
      "Browse repositories, inspect full markdown reviews, track daily activity, and manage sync state in one place.",
  },
  {
    icon: LayersIcon,
    title: "Built-in usage controls",
    description:
      "Track monthly Free tier reviews clearly and upgrade to unlimited public and private repo reviews anytime.",
  },
] as const;

export function FeaturesGridSection() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
          Capabilities
        </p>
        <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Engineered for signal, not noise.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Every stage of PreMerge is built to surface real defects and security
          risks without flooding pull requests with trivial style nitpicks.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <article
            key={title}
            className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/35"
          >
            <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-muted/60 text-primary">
              <Icon className="size-4" />
            </span>
            <h3 className="mt-4 text-sm font-semibold text-foreground sm:text-base">
              {title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
