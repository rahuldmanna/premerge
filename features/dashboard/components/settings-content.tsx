/**
 * Settings page body with Profile and Subscription & Usage tabs.
 */

"use client";

import { format } from "date-fns";
import { CheckIcon, LockIcon, SparklesIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getDisplayName,
  getInitials,
} from "@/components/user/user-menu";
import { CancelSubscriptionButton } from "@/features/billing/components/cancel-subscription-button";
import { UpgradeButton } from "@/features/billing/components/upgrade-button";
import { statusBadge } from "@/features/dashboard/lib/status-styles";
import type { UserSubscription } from "@/features/dashboard/lib/types";
import { PLAN_DETAILS } from "@/features/settings/lib/plan-details";
import type {
  SettingsProfile,
  UsageSummary,
} from "@/features/settings/types/settings";
import { cn } from "@/lib/utils";

type SettingsContentProps = {
  profile: SettingsProfile;
  subscription: UserSubscription;
  usage: UsageSummary;
};

function formatRenewalDate(renewsAt: string | null): string | null {
  if (!renewsAt) {
    return null;
  }

  return format(new Date(renewsAt), "MMMM d, yyyy");
}

function getSubscriptionStatusLabel(status: UserSubscription["status"]): string {
  if (status === "active") {
    return "Active";
  }

  if (status === "trialing") {
    return "Trialing";
  }

  return "Canceled";
}

function ProfileTab({ profile }: { profile: SettingsProfile }) {
  const displayName = getDisplayName(profile);
  const initials = getInitials(profile);
  const memberSince = format(new Date(profile.memberSince), "MMMM d, yyyy");

  return (
    <Card>
      <CardHeader className="border-b border-border/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base font-semibold">Profile</CardTitle>
            <CardDescription>
              Account identity synced from your GitHub OAuth sign-in.
            </CardDescription>
          </div>
          <Badge variant="outline" className="gap-1 font-mono text-[10px]">
            <LockIcon className="size-3" />
            Synced via GitHub
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 pt-2">
        <div className="flex items-center gap-4">
          <Avatar size="lg" className="ring-1 ring-border">
            {profile.image ? (
              <AvatarImage src={profile.image} alt={displayName} />
            ) : null}
            <AvatarFallback className="bg-primary/10 font-mono text-sm font-medium text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-foreground">{displayName}</p>
            <p className="text-xs text-muted-foreground">{profile.email}</p>
            <p className="font-mono text-[11px] text-muted-foreground">
              Member since {memberSince}
            </p>
          </div>
        </div>
        <Separator />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="name">Display name</Label>
            <Input
              id="name"
              defaultValue={profile.name}
              readOnly
              className="bg-muted/40"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              defaultValue={profile.email}
              readOnly
              className="bg-muted/40"
            />
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/20">
        <p className="text-xs text-muted-foreground">
          Profile fields are read-only here. Update your name or email directly
          in your GitHub account settings.
        </p>
      </CardFooter>
    </Card>
  );
}

function UsageMeter({ usage }: { usage: UsageSummary }) {
  if (usage.limit === null) {
    return (
      <div className="rounded-md border border-success/25 bg-success/5 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-foreground">
            Monthly AI reviews
          </span>
          <span className="font-mono text-xs font-semibold text-success tabular-nums">
            {usage.used} used · Unlimited
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Your Pro plan includes unlimited automated pull request reviews across
          public and private repositories.
        </p>
      </div>
    );
  }

  const percent = Math.min(100, Math.round((usage.used / usage.limit) * 100));
  const atLimit = usage.used >= usage.limit;

  return (
    <div className="space-y-2.5 rounded-md border border-border bg-muted/25 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-foreground">
          Monthly review quota
        </span>
        <span
          className={cn(
            "font-mono text-xs font-semibold tabular-nums",
            atLimit ? "text-destructive" : "text-foreground"
          )}
        >
          {usage.used} / {usage.limit} reviews used
        </span>
      </div>
      <Progress value={percent} aria-label="Monthly review quota" />
      <p className="text-xs text-muted-foreground">
        {atLimit
          ? "You have reached your Free plan limit for this month. Upgrade to Pro for unlimited reviews."
          : `${usage.limit - usage.used} reviews remaining this calendar month.`}
      </p>
    </div>
  );
}

function SubscriptionTab({
  subscription,
  usage,
}: {
  subscription: UserSubscription;
  usage: UsageSummary;
}) {
  const planDetails = PLAN_DETAILS[subscription.plan];
  const renewalDate = formatRenewalDate(subscription.renewsAt);
  const statusLabel = getSubscriptionStatusLabel(subscription.status);
  const isProActive =
    subscription.plan === "pro" &&
    (subscription.status === "active" || subscription.status === "trialing");

  let badgeTone: "success" | "neutral" | "warning" = "neutral";
  if (isProActive) {
    badgeTone = "success";
  } else if (subscription.status === "canceled") {
    badgeTone = "warning";
  }

  return (
    <div className="space-y-6">
      <Card className={cn(isProActive && "border-primary/35")}>
        <CardHeader className="border-b border-border/60">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <SparklesIcon className="size-4 text-primary" />
                Subscription & usage
              </CardTitle>
              <CardDescription>
                Monitor your monthly AI review quota and manage your PreMerge plan.
              </CardDescription>
            </div>
            <span className={statusBadge(badgeTone)}>
              {planDetails.label} · {statusLabel}
            </span>
          </div>
        </CardHeader>

        <CardContent className="space-y-5 pt-2">
          <UsageMeter usage={usage} />

          {renewalDate ? (
            <p className="font-mono text-xs text-muted-foreground">
              {subscription.status === "canceled"
                ? `Pro access remains active until ${renewalDate}`
                : `Next billing renewal on ${renewalDate}`}
            </p>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            {(["free", "pro"] as const).map((tierKey) => {
              const tier = PLAN_DETAILS[tierKey];
              const isCurrent = subscription.plan === tierKey;

              return (
                <div
                  key={tierKey}
                  className={cn(
                    "flex flex-col justify-between rounded-md border p-4",
                    isCurrent
                      ? "border-primary/40 bg-primary/5"
                      : "border-border bg-card"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">
                        {tier.label}
                      </p>
                      {isCurrent ? (
                        <Badge variant="default" className="font-mono text-[10px]">
                          Current
                        </Badge>
                      ) : null}
                    </div>
                    <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>

        <CardFooter className="flex flex-wrap items-center justify-between gap-3 bg-muted/20">
          <p className="text-xs text-muted-foreground">
            Billing and subscriptions are processed securely via Razorpay.
          </p>
          <div className="flex flex-wrap gap-2">
            {subscription.plan === "free" ? <UpgradeButton /> : null}
            {subscription.plan === "pro" ? (
              <CancelSubscriptionButton
                disabled={subscription.status === "canceled"}
              />
            ) : null}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

/**
 * Settings page with tabbed Profile and Subscription sections.
 */
export function SettingsContent({
  profile,
  subscription,
  usage,
}: SettingsContentProps) {
  return (
    <div className="flex flex-1 flex-col p-6">
      <Tabs defaultValue="profile" className="w-full max-w-3xl">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="subscription">Billing & usage</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6 space-y-6">
          <ProfileTab profile={profile} />
        </TabsContent>

        <TabsContent value="subscription" className="mt-6 space-y-6">
          <SubscriptionTab subscription={subscription} usage={usage} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
