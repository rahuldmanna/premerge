/**
 * Pricing section comparing Free and Pro plans using real plan copy.
 */

import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FREE_MONTHLY_LIMIT } from "@/features/billing/lib/limits";
import { PLAN_DETAILS } from "@/features/settings/lib/plan-details";

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="border-y border-border/80 bg-muted/20"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            Pricing
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Start free. Scale when your team ships more.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Try PreMerge on public repositories with zero setup friction, or
            unlock unlimited reviews and private repo support with Pro.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {PLAN_DETAILS.free.label}
                </h3>
                <Badge variant="secondary" className="font-mono text-[10px]">
                  {FREE_MONTHLY_LIMIT} reviews / month
                </Badge>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Ideal for individual developers, open-source maintainers, and
                evaluating PreMerge.
              </p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-3xl font-bold tracking-tight text-foreground">
                  Free
                </span>
                <span className="text-xs text-muted-foreground">
                  forever on public repos
                </span>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-5 text-sm text-muted-foreground">
                {PLAN_DETAILS.free.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<Link href="/sign-in" />}
              className="mt-8 w-full"
            >
              Start for free
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-primary/45 bg-card p-6 shadow-md ring-1 ring-primary/15 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {PLAN_DETAILS.pro.label}
                </h3>
                <Badge variant="default" className="font-mono text-[10px]">
                  Recommended
                </Badge>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Built for active engineering teams shipping across private and
                public repositories.
              </p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-3xl font-bold tracking-tight text-foreground">
                  Unlimited
                </span>
                <span className="text-xs text-muted-foreground">
                  PR reviews · Razorpay subscription
                </span>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-5 text-sm text-muted-foreground">
                {PLAN_DETAILS.pro.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/sign-in" />}
              className="mt-8 w-full"
            >
              Get started with Pro
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
