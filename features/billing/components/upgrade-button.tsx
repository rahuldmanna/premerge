/**
 * Client button that opens Razorpay Checkout for the Pro plan.
 *
 * Razorpay Checkout is a hosted payment modal loaded from their CDN script.
 * We create the subscription on the server first, then pass `subscription_id`
 * to Checkout so Razorpay can collect payment and fire webhooks to activate Pro.
 *
 * @module features/billing/components/upgrade-button
 */

"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useState } from "react";
import { toast } from "sonner";

import { statusButtonClass } from "@/features/dashboard/lib/status-styles";
import {
  getCurrentSubscription,
  startProSubscription,
} from "@/lib/actions/billing";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/** Minimal type for the global `window.Razorpay` constructor from checkout.js. */
type RazorpayCheckout = new (options: Record<string, unknown>) => {
  open: () => void;
};

declare global {
  interface Window {
    Razorpay?: RazorpayCheckout;
  }
}

/** Official Razorpay Checkout script — loads the payment modal in the browser. */
const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";
const ACTIVATION_POLL_INTERVAL_MS = 2_000;
const ACTIVATION_POLL_ATTEMPTS = 15;

/**
 * Renders "Upgrade to Pro" and launches Razorpay Checkout on click.
 *
 * @returns Button plus lazy-loaded Razorpay script tag.
 */
export function UpgradeButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [waitingForActivation, setWaitingForActivation] = useState(false);

  async function waitForActivation() {
    setWaitingForActivation(true);

    try {
      for (let attempt = 0; attempt < ACTIVATION_POLL_ATTEMPTS; attempt++) {
        await new Promise((resolve) =>
          window.setTimeout(resolve, ACTIVATION_POLL_INTERVAL_MS)
        );

        const subscription = await getCurrentSubscription();
        if (subscription.plan === "pro" && subscription.status === "active") {
          toast.success("Your Pro plan is now active.");
          router.refresh();
          return;
        }
      }

      toast.info(
        "Payment received. Pro activation is still pending; check Razorpay webhook deliveries."
      );
      router.refresh();
    } catch (error) {
      console.error("Could not verify Razorpay subscription activation", error);
      toast.error(
        "Payment was received, but activation could not be verified. Refresh the page shortly."
      );
    } finally {
      setWaitingForActivation(false);
    }
  }

  async function handleUpgrade() {
    const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!key) {
      toast.error("Razorpay is not configured yet.");
      return;
    }

    if (!window.Razorpay) {
      toast.error("Checkout is still loading, please try again in a moment.");
      return;
    }

    setLoading(true);

    try {
      // Server creates the Razorpay subscription and returns its id for Checkout.
      const { subscriptionId } = await startProSubscription();

      const checkout = new window.Razorpay({
        key,
        subscription_id: subscriptionId,
        name: "PreMerge",
        description: "Pro plan — unlimited AI reviews",
        handler: () => {
          toast.info("Payment received. Waiting for Razorpay to activate Pro…");
          void waitForActivation();
        },
      });

      checkout.open();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not start checkout.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Script src={RAZORPAY_SCRIPT_URL} strategy="lazyOnload" />
      <Button
        onClick={handleUpgrade}
        disabled={loading || waitingForActivation}
        className={cn(statusButtonClass.success)}
      >
        {loading
          ? "Opening checkout…"
          : waitingForActivation
            ? "Confirming payment…"
            : "Upgrade to Pro"}
      </Button>
    </>
  );
}
