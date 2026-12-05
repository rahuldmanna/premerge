/**
 * React hook for responsive "mobile" layout detection.
 *
 * Uses `matchMedia` with a 768px breakpoint (Tailwind's `md` default).
 * Uses `useSyncExternalStore` so SSR stays consistent without effect-time
 * state updates.
 */

import * as React from "react";

/** Viewport width below this value is considered "mobile". Matches Tailwind `md`. */
const MOBILE_BREAKPOINT = 768;
const MOBILE_QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;

function subscribeToMobileChange(callback: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.innerWidth < MOBILE_BREAKPOINT;
}

function getMobileServerSnapshot() {
  return false;
}

/**
 * Tracks whether the viewport is narrower than the mobile breakpoint.
 *
 * @returns `true` when viewport width is less than 768px.
 */
export function useIsMobile() {
  return React.useSyncExternalStore(
    subscribeToMobileChange,
    getMobileSnapshot,
    getMobileServerSnapshot
  );
}
