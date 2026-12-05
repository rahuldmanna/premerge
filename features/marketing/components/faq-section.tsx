/**
 * Frequently asked questions section using shadcn Accordion.
 */

"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    id: "permissions",
    question: "What GitHub permissions does PreMerge request?",
    answer:
      "PreMerge uses GitHub OAuth for authentication and a scoped GitHub App for repository access. You decide whether to grant access to all repositories or only specific ones, and you can revoke access anytime from GitHub or the PreMerge dashboard.",
  },
  {
    id: "sync",
    question: "Do I have to sync my entire repository before PR reviews work?",
    answer:
      "No. Pull request reviews work immediately as soon as the GitHub App is installed. Optional codebase sync indexes your default branch into Pinecone so reviews can pull related context from files outside the PR diff.",
  },
  {
    id: "events",
    question: "When does PreMerge automatically review a pull request?",
    answer:
      "PreMerge listens to GitHub pull request webhooks for opened, synchronize (new commits pushed), and reopened events, queueing background jobs reliably via Inngest and posting markdown comments directly on the PR.",
  },
  {
    id: "plans",
    question: "What is the difference between Free and Pro?",
    answer:
      "The Free plan includes up to 5 completed AI reviews per calendar month on public repositories. Pro removes the monthly cap and enables reviews across both public and private repositories via Razorpay subscription billing.",
  },
] as const;

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
          FAQ
        </p>
        <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Common questions
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Everything you need to know about connecting repositories and running
          automated reviews.
        </p>
      </div>

      <div className="mt-10 rounded-xl border border-border bg-card px-5 py-2 sm:px-6">
        <Accordion>
          {FAQS.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="py-4 text-sm font-medium text-foreground hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
