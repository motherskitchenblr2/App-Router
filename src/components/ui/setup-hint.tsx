import { useState, useEffect } from "react";
import { X, AlertCircle, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";

export interface SetupHintProps {
  /** Unique key for this hint type — used for sessionStorage dismissal */
  key: string;
  /** Human-readable message */
  message: string;
  /** Optional action: navigates to settings/model picker */
  action?: {
    label: string;
    href: string;
  };
  /** Optional filter to pass to model picker (e.g. "vision", "reasoning") */
  filter?: string;
  className?: string;
}

export function SetupHint({
  key,
  message,
  action,
  filter,
  className,
}: SetupHintProps) {
  const navigate = useNavigate();
  const [dismissed, setDismissed] = useState(false);
  const storageKey = `setup-hint-dismissed-${key}`;

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(storageKey);
      if (stored === "true") setDismissed(true);
    } catch {
      /* private mode */
    }
  }, [storageKey]);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(storageKey, "true");
    } catch {
      /* private mode */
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

  return (
    <div
      className={cn(
        "flex items-start gap-2 rounded-md bg-amber-50/80 border border-amber-200 p-2.5 text-[11px] text-amber-900",
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600" aria-hidden />
      <div className="flex-1 min-w-0">
        <p className="font-medium">{message}</p>
        {action && (
          <button
            type="button"
            onClick={handleAction}
            className="mt-1 inline-flex items-center gap-1 text-xs font-medium underline underline-offset-2 hover:text-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-400 rounded"
          >
            {action.label}
            <ExternalLink className="h-2.5 w-2.5" aria-hidden />
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss hint"
        className="shrink-0 grid h-5 w-5 place-items-center rounded text-amber-500 hover:bg-amber-100 transition-colors"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
}