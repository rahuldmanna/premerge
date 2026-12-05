/**
 * Three-step "How it works" pipeline section on the landing page.
 */

import { BotIcon, GitPullRequestIcon } from "lucide-react";

import { GithubIcon } from "@/features/dashboard/components/icons/github-icon";

const STEPS = [
  {
    step: "01",
    icon: GithubIcon,
    title: "Connect GitHub App",
    description:
      "Sign in with GitHub and install PreMerge on your personal account or organization. Pick all repos or only the ones you want reviewed.",
  },
  {
    step: "02",
    icon: GitPullRequestIcon,
    title: "Open or update a PR",
    description:
      "Every opened, synchronized, or reopened pull request triggers a background job that chunks the diff and retrieves relevant context.",
  },
  {
    step: "03",
    icon: BotIcon,
    title: "Get structured AI reviews",
    description:
      "PreMerge posts actionable markdown feedback right onto the GitHub pull request and logs full review history in your dashboard.",
  },
] as const;

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-y border-border/80 bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            Workflow
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            From webhook to actionable review in seconds.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            No YAML pipelines, CI runners, or manual CLI steps. Install once and
            let PreMerge review every pull request automatically.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map(({ step, icon: Icon, title, description }) => (
            <article
              key={step}
              className="relative flex flex-col rounded-xl border border-border bg-card p-6 shadow-2xs transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </span>
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  STEP {step}
                </span>
              </div>
              <h3 className="mt-5 text-base font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
