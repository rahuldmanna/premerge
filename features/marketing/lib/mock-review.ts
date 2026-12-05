/**
 * Sample data used exclusively for the landing page PR review preview card.
 *
 * Kept separate from real Prisma/API types so marketing visuals remain
 * clearly isolated from production dashboard data.
 */

export type MockDiffLine = {
  lineNumber: number;
  type: "context" | "removed" | "added";
  code: string;
};

export type MockReviewFinding = {
  severity: "issue" | "suggestion" | "good";
  label: string;
  title: string;
  body: string;
};

export const MOCK_PR_PREVIEW = {
  repo: "acme/checkout-service",
  prNumber: 148,
  title: "Enforce signature check & idempotency on webhook handler",
  headBranch: "feat/webhook-hardening",
  baseBranch: "main",
  filePath: "src/app/api/webhooks/billing/route.ts",
  status: "Reviewed in 6.4s",
  diffLines: [
    {
      lineNumber: 18,
      type: "context",
      code: "const signature = request.headers.get(\"x-webhook-signature\");",
    },
    {
      lineNumber: 19,
      type: "removed",
      code: "const payload = await request.json();",
    },
    {
      lineNumber: 20,
      type: "added",
      code: "const rawBody = await request.text();",
    },
    {
      lineNumber: 21,
      type: "added",
      code: "verifyHmacSignature(rawBody, signature, WEBHOOK_SECRET);",
    },
    {
      lineNumber: 22,
      type: "added",
      code: "const payload = WebhookEventSchema.parse(JSON.parse(rawBody));",
    },
  ] satisfies MockDiffLine[],
  findings: [
    {
      severity: "good",
      label: "What looks good",
      title: "Raw body verified before JSON parsing",
      body: "Computing HMAC over the raw request text prevents subtle canonicalization mismatches.",
    },
    {
      severity: "issue",
      label: "Issue",
      title: "Missing constant-time check inside verifyHmacSignature",
      body: "Ensure verifyHmacSignature uses crypto.timingSafeEqual on equal-length buffers and rejects missing signature headers with HTTP 401.",
    },
    {
      severity: "suggestion",
      label: "Suggestion",
      title: "Guard against malformed JSON before schema parse",
      body: "Wrap JSON.parse(rawBody) in a try/catch returning 400 so invalid payloads do not trigger a 500 retry loop.",
    },
  ] satisfies MockReviewFinding[],
} as const;
