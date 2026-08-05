"use client";

import * as React from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia(QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Reads the user's `prefers-reduced-motion` preference, following the same
 * `window.matchMedia` check established in `hero.tsx`, via
 * `useSyncExternalStore` so it stays in sync with live changes without
 * triggering a setState-in-effect cascade. Reports `false` on the server and
 * on the very first client render so there's nothing for React to reconcile
 * against — the real value lands in the same commit React hydrates with,
 * well before any scroll-triggered animation this feeds into can fire.
 */
export function usePrefersReducedMotion() {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
