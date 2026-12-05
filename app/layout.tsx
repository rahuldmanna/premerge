/**
 * Root layout for the PreMerge Next.js application.
 *
 * Configures Geist Sans for UI copy, JetBrains Mono for code and technical
 * labels, global metadata/OG fields, theme switching, and toast notifications.
 */

import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";

/** Sans-serif family used across all UI headings, navigation, and prose. */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/** Monospace font reserved for code snippets, PR refs, and numeric labels. */
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const APP_DESCRIPTION =
  "Automated AI pull request reviews for GitHub teams. Catch bugs, security risks, and performance issues before you merge.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ||
      process.env.BETTER_AUTH_URL ||
      "http://localhost:3000"
  ),
  applicationName: "PreMerge",
  title: {
    default: "PreMerge — AI Pull Request Reviewer",
    template: "%s · PreMerge",
  },
  description: APP_DESCRIPTION,
  keywords: [
    "PreMerge",
    "AI code review",
    "GitHub pull request reviewer",
    "developer tools",
    "automated PR review",
  ],
  openGraph: {
    type: "website",
    siteName: "PreMerge",
    title: "PreMerge — AI Pull Request Reviewer",
    description: APP_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "PreMerge — AI Pull Request Reviewer",
    description: APP_DESCRIPTION,
  },
};

/**
 * Root HTML shell wrapping all routes.
 *
 * @param children - Page content from nested layouts and route segments.
 * @returns The `<html>` and `<body>` structure with theme provider and toasts.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        geistSans.variable,
        jetbrainsMono.variable
      )}
      // next-themes updates class on <html> before hydration
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
