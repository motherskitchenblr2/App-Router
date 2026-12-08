import { useFeatureFlag } from "../../lib/feature-flags.ts";

interface FeatureGateProps {
  flag: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Conditionally renders children based on a feature flag.
 * When the flag is disabled (false or missing), renders `fallback` (default: nothing).
 * The flag is evaluated at build time via Vite define — disabled branches are tree-shaken.
 */
export function FeatureGate({ flag, children, fallback = null }: FeatureGateProps) {
  const enabled = useFeatureFlag(flag);
  if (!enabled) return <>{fallback}</>;
  return <>{children}</>;
}