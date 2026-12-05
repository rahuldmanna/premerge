# PreMerge

<p align="left">
  <img src="./public/premerge-mark.svg" alt="PreMerge logo" width="44" height="44" />
</p>

An AI-powered GitHub pull request reviewer that automatically analyzes code changes and posts structured, actionable review comments directly on your pull requests. Connect your GitHub App once and every `opened`, `synchronize`, or `reopened` PR receives an automated markdown review.

## Overview

PreMerge is a full-stack SaaS built with Next.js (App Router), PostgreSQL, Prisma, Better Auth, Inngest, Pinecone, and the Vercel AI SDK. When a GitHub pull request webhook fires, PreMerge fetches the PR diff, retrieves the most relevant code chunks via Pinecone vector search, generates a structured review using OpenRouter + Vercel AI SDK, and posts the feedback back to GitHub.

Optionally, you can sync an entire repository branch into Pinecone for deeper cross-file awareness — helping reviews reference callers, types, and modules outside the diff.

## Key Features

- **Automated PR Webhooks** — Triggers reviews on `opened`, `synchronize`, and `reopened` pull request events
- **Structured Severity Feedback** — Highlights issues, non-blocking suggestions, and positive patterns across correctness, security, performance, reliability, and maintainability
- **Vector-Indexed Context** — Chunks PR diffs into Pinecone and optionally syncs entire repository codebases for cross-file awareness
- **Modern Workspace Dashboard** — Overview metrics & Recharts activity chart, searchable Repositories list with codebase sync controls, filterable Pull Requests list, and rich Markdown PR review detail pages
- **GitHub App & OAuth** — Sign in via Better Auth GitHub OAuth and manage scoped GitHub App installations
- **Plans & Billing** — Free plan (5 reviews/month on public repos) and Pro plan (unlimited reviews on public and private repos) backed by Razorpay subscriptions
- **Light & Dark Themes** — High-contrast developer UI with centralized OKLCH CSS variables

## Tech Stack

### Frontend
- **Next.js 16** (App Router) & **React 19**
- **TypeScript**
- **Tailwind CSS v4** & **shadcn/ui** (`@base-ui/react`)
- **TanStack Query** for infinite repository pagination and sync polling
- **Recharts** for review activity visualization
- **Streamdown** + `@streamdown/code` for syntax-highlighted AI review Markdown
- **Lucide React** & **next-themes**

### Backend, AI & Infrastructure
- **PostgreSQL** & **Prisma 7**
- **Better Auth** (GitHub OAuth)
- **Inngest** for background PR review and repository sync jobs
- **Vercel AI SDK** (`generateText`) + **OpenRouter**
- **Pinecone** vector database
- **Octokit** (GitHub App API & webhook verification)
- **Razorpay** subscriptions and webhook billing

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database
- GitHub OAuth App + GitHub App
- Pinecone index configured with `chunk_text` embeddings
- OpenRouter API key
- Razorpay account (for Pro subscriptions)

### Setup

1. Copy the environment template:

```bash
cp .env.example .env
```

2. Fill in the values in `.env` for PostgreSQL, Better Auth, GitHub OAuth and App, OpenRouter, Pinecone, and Razorpay. Keep the file private; it is ignored by Git.
3. Install dependencies, apply database migrations, and start the dev server:

```bash
npm install
npx prisma migrate dev
npm run dev
```

4. Run the Inngest dev server in a separate terminal when testing background jobs locally (`INNGEST_DEV=1`):

```bash
npx inngest-cli@latest dev
```

Open [http://localhost:3000](http://localhost:3000), sign in with GitHub, install the GitHub App, and open a pull request on a connected repository.

## Project Structure

```text
app/                    # Next.js routes, layouts, metadata, and API handlers
components/             # Shared UI primitives, brand logo, theme toggle, auth & user menu
features/
  billing/              # Razorpay subscriptions, limits, and checkout controls
  dashboard/            # Dashboard shell, breadcrumbs, overview chart, repos, settings
  github/               # GitHub App installation, webhooks, and repository queries
  inngest/              # Inngest client and background job setup
  marketing/            # Landing page sections and isolated mock review preview data
  overview/             # Dashboard overview aggregation
  pull-requests/        # Pull requests list, detail loaders, and AI markdown renderer
  repo-sync/            # Optional repository codebase indexing into Pinecone
  reviews/              # PR review generation and GitHub comment posting pipeline
  settings/             # User settings, profile, and plan copy
lib/                    # Auth, Prisma DB client, and thin Server Actions
prisma/                 # Database schema and migrations
```
