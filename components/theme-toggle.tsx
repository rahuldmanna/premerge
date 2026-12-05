/**
 * Accessible light/dark theme toggle button backed by `next-themes`.
 *
 * Uses `useSyncExternalStore` to avoid hydration mismatches on initial render
 * while avoiding a cascading render from `useEffect` + `setState`.
 */

"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

const emptySubscribe = () => () => {};

function useIsHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

type ThemeToggleProps = {
  className?: string;
};

/**
 * One-click button that toggles between light and dark themes.
 *
 * @param className - Optional extra classes for the button.
 * @returns Icon button with clear accessible label.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useIsHydrated();

  const isDark = hydrated ? resolvedTheme === "dark" : true;
  const nextTheme = isDark ? "light" : "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  function handleToggle() {
    setTheme(nextTheme);
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className={className}
    >
      {isDark ? (
        <SunIcon aria-hidden="true" className="size-4" />
      ) : (
        <MoonIcon aria-hidden="true" className="size-4" />
      )}
    </Button>
  );
}
