"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** A browser-only value, read after hydration (server and first client render use `fallback`). */
export function useClientValue<T>(read: () => T, fallback: T): T {
  return useSyncExternalStore(noop, read, () => fallback);
}

type Nav = Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };

export const prefersStill = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean((navigator as Nav).connection?.saveData);

let glCache: boolean | undefined;
export const canWebGL = () => {
  if (glCache === undefined) {
    const c = document.createElement("canvas");
    glCache = Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  }
  return glCache && !(navigator as Nav).connection?.saveData;
};
