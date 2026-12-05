/**
 * Footer for the PreMerge public landing page.
 */

import Link from "next/link";

import { PreMergeLogo } from "@/components/brand/premerge-logo";

export function LandingFooter() {
  return (
    <footer className="border-t border-border/80 bg-muted/15">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-2">
          <PreMergeLogo size="sm" />
          <p className="text-xs text-muted-foreground">
            Automated AI pull request reviews with repository context.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
          <Link href="#how-it-works" className="hover:text-foreground">
            How it works
          </Link>
          <Link href="#features" className="hover:text-foreground">
            Features
          </Link>
          <Link href="#pricing" className="hover:text-foreground">
            Pricing
          </Link>
          <Link href="#faq" className="hover:text-foreground">
            FAQ
          </Link>
          <Link href="/sign-in" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </footer>
  );
}
