import { validateEnv } from "./env.server.ts";

let _flags: Record<string, boolean> | null = null;

function getFlags(): Record<string, boolean> {
  if (_flags !== null) return _flags;
  const env = validateEnv();
  _flags = (env.FEATURE_FLAGS ?? {}) as Record<string, boolean>;
  return _flags;
}

/**
 * Server-side feature flag check.
 * Returns `true` only when the flag is explicitly set to `true` in FEATURE_FLAGS.
 * Missing or `false` flags return `false`.
 */
export function isFeatureEnabled(flag: string): boolean {
  const flags = getFlags();
  return flags[flag] === true;
}

/**
 * Reset cached flags (test helper).
 */
export function __resetFlags(): void {
  _flags = null;
}

// Client-side types and hook (tree-shaken by Vite define)
export interface FeatureFlagsClient {
  [flag: string]: boolean;
}

declare global {
  interface Window {
    __FEATURE_FLAGS__: FeatureFlagsClient;
  }
}

/**
 * Client-side feature flag hook.
 * Reads from `VITE_FEATURE_FLAGS` injected at build time via Vite `define`.
 * Dead code is eliminated for disabled flags.
 */
export function useFeatureFlag(flag: string): boolean {
  if (typeof window === "undefined") return false;
  const flags = window.__FEATURE_FLAGS__ ?? {};
  return flags[flag] === true;
}