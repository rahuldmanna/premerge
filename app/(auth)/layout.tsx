/**
 * Layout for unauthenticated routes (`/sign-in`).
 *
 * Redirects signed-in users to `/dashboard` via `requireUnauth`.
 * Uses a split-screen engineering showcase on desktop and a focused single
 * column on mobile.
 */

import Link from "next/link";
import { ArrowLeftIcon, CheckCircle2Icon, GitPullRequestIcon, ShieldCheckIcon, SparklesIcon } from "lucide-react";

import { PreMergeLogo } from "@/components/brand/premerge-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { requireUnauth } from "@/lib/auth-session";

const AUTH_HIGHLIGHTS = [
  {
    icon: GitPullRequestIcon,
    title: "Instant PR reviews",
    description:
      "Webhook-driven analysis on every opened, updated, or reopened PR.",
  },
  {
    icon: SparklesIcon,
    title: "Cross-file context",
    description:
      "Vector-indexed diffs plus optional full-repo sync for deeper feedback.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Scoped permissions",
    description:
      "Select specific repositories and revoke access anytime from GitHub.",
  },
] as const;

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireUnauth();

  return (
    <div className="grid min-h-svh flex-1 lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-sidebar p-10 text-sidebar-foreground lg:flex">
        <div
          aria-hidden="true"
          className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-primary/15 blur-3xl"
        />

        <div className="relative z-10">
          <Link href="/" className="inline-flex">
            <PreMergeLogo showTag size="md" />
          </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-6">
          <div className="space-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
              PreMerge Workspace
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Automated code reviews built for modern GitHub teams.
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Catch logic bugs, security vulnerabilities, and performance
              regressions before code hits{" "}
              <code className="rounded-sm bg-muted px-1 py-0.5 font-mono text-xs text-foreground">
                main
              </code>
              .
            </p>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-card/85 p-4 shadow-sm backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-muted-foreground">
                pr #148 · feat/webhook-hardening
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-success">
                <CheckCircle2Icon className="size-3.5" />
                Posted
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              “Raw body verified before JSON parsing. Consider using{" "}
              <code className="rounded-sm bg-muted px-1 py-0.5 font-mono text-[11px] text-foreground">
                crypto.timingSafeEqual
              </code>{" "}
              for constant-time HMAC signature validation.”
            </p>
          </div>

          <div className="grid gap-3 pt-2">
            {AUTH_HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-background text-primary">
                  <Icon className="size-3.5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground">{title}</p>
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 font-mono text-xs text-muted-foreground">
          Connect GitHub · Open PR · Ship with confidence
        </div>
      </aside>

      <div className="flex flex-col bg-background">
        <div className="flex items-center justify-between px-4 py-4 sm:px-8">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href="/" />}
          >
            <ArrowLeftIcon className="size-3.5" />
            Back to home
          </Button>
          <ThemeToggle />
        </div>

        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-8">
          <div className="w-full max-w-sm">{children}</div>
        </main>
      </div>
    </div>
  );
}
