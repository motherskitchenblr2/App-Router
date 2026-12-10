import { useState, useEffect } from "react";
import { X, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";

export interface SharedWorkspaceNoticeProps {
  /** Unique key for this notice — used for localStorage dismissal */
  key?: string;
  /** Custom message override */
  message?: string;
  /** Optional action link */
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}

/**
 * Notice shown on first visit explaining the shared prototype workspace.
 * Dismissed state persists in localStorage so it only shows once per browser.
 */
export function SharedWorkspaceNotice({
  key = "shared-workspace",
  message,
  action,
  className,
}: SharedWorkspaceNoticeProps) {
  const navigate = useNavigate();
  const [dismissed, setDismissed] = useState(false);
  const storageKey = `notice-dismissed-${key}`;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored === "true") setDismissed(true);
    } catch {
      /* private mode */
    }
  }, [storageKey]);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(storageKey, "true");
    } catch {
      /* private mode */
    }
  };

  const handleAction = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (action) {
      navigate({ to: action.href });
    }
  };

  if (dismissed) return null;

  return (
    <div
      className={cn(
        "flex items-start gap-2 rounded-md bg-blue-50/80 border border-blue-200 p-3 text-[12px] text-blue-900",
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <Info className="h-4 w-4 shrink-0 mt-0.5 text-blue-600" aria-hidden />
      <div className="flex-1 min-w-0">
        <p className="font-medium">
          {message ??
            "This is a shared prototype workspace. All visitors see the same conversations — do not paste personal or sensitive data."}
        </p>
        {action && (
          <button
            type="button"
            onClick={handleAction}
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium underline underline-offset-2 hover:text-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-400 rounded"
          >
            {action.label}
            <Info className="h-2.5 w-2.5" aria-hidden />
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss notice"
        className="shrink-0 grid h-6 w-6 place-items-center rounded text-blue-500 hover:bg-blue-100 transition-colors"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
