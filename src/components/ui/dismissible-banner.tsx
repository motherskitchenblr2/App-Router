import { useState, useEffect } from "react";
import { X, AlertCircle, Info, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";

export type BannerVariant = "warning" | "info";

export interface DismissibleBannerProps {
  /** Unique key for this banner — used for storage dismissal */
  key: string;
  /** Human-readable message */
  message: string;
  /** Visual variant */
  variant?: BannerVariant;
  /** Optional action: navigates to a route */
  action?: {
    label: string;
    href: string;
  };
  /** Optional filter to pass to model picker (e.g. "vision", "reasoning") */
  filter?: string;
  /** Use localStorage (persistent) vs sessionStorage (session-only) */
  persistent?: boolean;
  className?: string;
}

/**
 * Unified dismissible banner component.
 * - warning (amber): capability hints, setup required
 * - info (blue): shared workspace notice, general info
 * - persistent: uses localStorage (survives tab close)
 * - non-persistent: uses sessionStorage (cleared on tab close)
 */
export function DismissibleBanner({
  key,
  message,
  variant = "warning",
  action,
  filter,
  persistent = false,
  className,
}: DismissibleBannerProps) {
  const navigate = useNavigate();
  const [dismissed, setDismissed] = useState(false);
  const storageKey = `banner-dismissed-${key}`;

  useEffect(() => {
    try {
      const stored = persistent
        ? localStorage.getItem(storageKey)
        : sessionStorage.getItem(storageKey);
      if (stored === "true") setDismissed(true);
    } catch {
      /* private mode / storage unavailable */
    }
  }, [storageKey, persistent]);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      if (persistent) localStorage.setItem(storageKey, "true");
      else sessionStorage.setItem(storageKey, "true");
    } catch {
      /* storage unavailable */
    }
  };

  const handleAction = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (action) {
      const href = filter ? `${action.href}?filter=${filter}` : action.href;
      navigate({ to: href });
    }
  };

  if (dismissed) return null;

  const isWarning = variant === "warning";
  const Icon = isWarning ? AlertCircle : Info;
  const baseClasses = "flex items-start gap-2 rounded-md border p-2.5 text-[11px]";
  const variantClasses = isWarning
    ? "bg-amber-50/80 border-amber-200 text-amber-900"
    : "bg-blue-50/80 border-blue-200 text-blue-900";

  return (
    <div
      className={cn(baseClasses, variantClasses, className)}
      role="status"
      aria-live="polite"
    >
      <Icon className={cn("h-3.5 w-3.5 shrink-0 mt-0.5", isWarning ? "text-amber-600" : "text-blue-600")} aria-hidden />
      <div className="flex-1 min-w-0">
        <p className="font-medium">{message}</p>
        {action && (
          <button
            type="button"
            onClick={handleAction}
            className="mt-1 inline-flex items-center gap-1 text-xs font-medium underline underline-offset-2 hover:text-current focus:outline-none focus:ring-1 focus:ring-current/50 rounded"
          >
            {action.label}
            <ExternalLink className="h-2.5 w-2.5" aria-hidden />
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss notice"
        className="shrink-0 grid h-5 w-5 place-items-center rounded text-current/60 hover:bg-current/10 transition-colors"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
}