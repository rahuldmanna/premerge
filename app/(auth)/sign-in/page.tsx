/**
 * Sign-in page — GitHub OAuth entry point for PreMerge.
 *
 * Reads an optional `callbackUrl` search param so flows like GitHub App
 * installation return the user to the right destination.
 */

import type { Metadata } from "next";

import { GithubSignInForm } from "@/components/auth/github-sign-in-form";
import { PreMergeLogo } from "@/components/brand/premerge-logo";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldSet,
} from "@/components/ui/field";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to PreMerge with your GitHub account.",
};

type SignInPageProps = {
  searchParams: Promise<{ callbackUrl?: string }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const { callbackUrl } = await searchParams;

  return (
    <Card className="border-border shadow-md">
      <CardHeader className="items-center text-center">
        <div className="mb-3 flex justify-center pt-1">
          <PreMergeLogo showWordmark={false} size="lg" />
        </div>
        <CardTitle className="text-lg font-semibold tracking-tight">
          Sign in to PreMerge
        </CardTitle>
        <CardDescription>
          Connect with GitHub to manage repositories and review pull requests.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldSet>
          <FieldGroup>
            <Field className="gap-4">
              <GithubSignInForm callbackUrl={callbackUrl} />
              <FieldDescription className="text-center text-xs leading-relaxed">
                We only request minimal identity permissions for authentication.
                Repository access is configured separately when installing the
                GitHub App.
              </FieldDescription>
            </Field>
          </FieldGroup>
        </FieldSet>
      </CardContent>
    </Card>
  );
}
