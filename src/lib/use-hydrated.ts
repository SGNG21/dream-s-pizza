"use client";
import { useSyncExternalStore } from "react";

/** true une fois côté client : évite les écarts d'hydratation avec l'état persisté (localStorage). */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}
