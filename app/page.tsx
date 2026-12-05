/**
 * PreMerge public landing page (`/`).
 */

import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  GitBranchIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/features/dashboard/components/icons/github-icon";
import { FaqSection } from "@/features/marketing/components/faq-section";
import { FeaturesGridSection } from "@/features/marketing/components/features-grid";
import { HeroReviewPreview } from "@/features/marketing/components/hero-review-preview";
import { HowItWorksSection } from "@/features/marketing/components/how-it-works";
import { LandingFooter } from "@/features/marketing/components/landing-footer";
import { LandingHeader } from "@/features/marketing/components/landing-header";
import { PricingSection } from "@/features/marketing/components/pricing-section";

const HERO_PILLARS = [
  { icon: ZapIcon, label: "Webhook-triggered in seconds" },
  { icon: GitBranchIcon, label: "Optional full-repo vector context" },
  { icon: ShieldCheckIcon, label: "Comments directly on GitHub PRs" },
] as const;

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <LandingHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45 mask-[radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-80 w-2xl -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                Automated AI PR Reviewer
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Catch bugs & risks{" "}
                <span className="text-primary">before you merge.</span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                PreMerge connects to your GitHub repositories, analyzes every
                pull request diff with semantic codebase context, and posts
                structured review feedback right where your team works.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  nativeButton={false}
                  render={<Link href="/sign-in" />}
                  className="h-10 px-5"
                >
                  <GithubIcon className="size-4" />
                  Continue with GitHub
                  <ArrowRightIcon className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  nativeButton={false}
                  render={<Link href="#how-it-works" />}
                  className="h-10 px-5"
                >
                  See how it works
                </Button>
              </div>

              <ul className="mt-8 flex flex-col gap-2.5 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-5">
                {HERO_PILLARS.map(({ icon: Icon, label }) => (
                  <li key={label} className="inline-flex items-center gap-1.5">
                    <Icon className="size-3.5 text-primary" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <HeroReviewPreview />
            </div>
          </div>
        </section>

        <HowItWorksSection />
        <FeaturesGridSection />
        <PricingSection />
        <FaqSection />

        <section className="border-t border-border/80 bg-muted/20">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6 sm:py-16">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Ship cleaner pull requests with PreMerge.
              </h2>
              <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
                <CheckIcon className="size-4 text-primary" />
                5 free AI pull request reviews every month. Connect GitHub in under
                two minutes.
              </p>
            </div>
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/sign-in" />}
              className="h-10 shrink-0 px-5"
            >
              <GithubIcon className="size-4" />
              Get started now
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
