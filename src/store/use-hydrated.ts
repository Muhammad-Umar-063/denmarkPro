"use client";

import { useEffect, useState } from "react";

/**
 * True only after the component has mounted on the client. Use to gate any UI
 * that depends on persisted (localStorage) store state, so SSR markup stays
 * stable and we avoid hydration mismatches.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
