import { useEffect, useLayoutEffect, useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { useNavigate } from "@tanstack/react-router";
import { Home, PanelLeft, Plus, Search, Settings, SunMoon, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/lib/chat-store";
import { NEW_TAB, useUiStore } from "@/lib/ui-store";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: Props) {
  const navigate = useNavigate();
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const setSettingsOpen = useUiStore((s) => s.setSettingsOpen);

  const restoreRef = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    if (!open) return;
    const el = document.activeElement;
    if (el instanceof HTMLElement) restoreRef.current = el;
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey || e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      onOpenChange(!open);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const startNewSession = () => {
    const ui = useUiStore.getState();
    if (!ui.openTabs.includes(NEW_TAB)) ui.openTab(NEW_TAB);
    else ui.activateTab(NEW_TAB);
    void useChatStore.getState().newConversation();
    void navigate({ to: "/chat" });
  };

  const actions = [
    { id: "new-session", label: "New session", keywords: ["chat", "create"], icon: Plus, run: startNewSession },
    {
      id: "toggle-sidebar",
      label: "Toggle sidebar",
      keywords: ["panel", "layout"],
      icon: PanelLeft,
      run: toggleSidebar,
    },
    {
      id: "device-adviser",
      label: "Open Device Adviser",
      keywords: ["device", "hardware", "advisor"],
      icon: Zap,
      run: () => void navigate({ to: "/device-adviser" }),
    },
    {
      id: "settings",
      label: "Open Settings",
      keywords: ["preferences", "model", "provider"],
      icon: Settings,
      run: () => setSettingsOpen(true),
    },
    {
      id: "toggle-theme",
      label: theme === "light" ? "Switch to dark theme" : "Switch to light theme",
      keywords: ["appearance", "color", "dark", "light"],
      icon: SunMoon,
      run: () => setTheme(theme === "light" ? "dark" : "light"),
    },
    {
      id: "home",
      label: "Go Home",
      keywords: ["sessions", "history", "start"],
      icon: Home,
      run: () => void navigate({ to: "/" }),
    },
  ];

  const runAction = (run: () => void) => {
    onOpenChange(false);
    run();
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/20 backdrop-blur-[1px]" />
        <Dialog.Content
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const el = restoreRef.current;
            if (el?.isConnected) el.focus();
          }}
          className="fixed top-[15vh] left-1/2 z-50 w-[min(560px,92vw)] -translate-x-1/2 overflow-hidden rounded-lg bg-surface hairline shadow-2xl focus:outline-none"
        >
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <Dialog.Description className="sr-only">
            Type to filter commands. Use arrow keys to move, Enter to run, Escape to close.
          </Dialog.Description>
          <Command
            label="Command palette"
            loop
            vimBindings={false}
            className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-faint [&_[cmdk-group-heading]]:uppercase"
          >
            <div className="flex items-center gap-2 border-b border-line px-3">
              <Search className="h-3.5 w-3.5 shrink-0 text-faint" aria-hidden="true" />
              <Command.Input
                autoFocus
                placeholder="Type a command or search…"
                className="h-10 w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-faint"
              />
              <kbd className="shrink-0 rounded bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-faint">
                esc
              </kbd>
            </div>

            <Command.List className="max-h-[min(60vh,360px)] overflow-y-auto p-1.5">
              <Command.Empty className="px-3 py-6 text-center text-xs text-faint">
                No matching commands.
              </Command.Empty>
              <Command.Group heading="Actions">
                {actions.map((action) => (
                  <Command.Item
                    key={action.id}
                    value={action.label}
                    keywords={action.keywords}
                    onSelect={() => runAction(action.run)}
                    className={cn(
                      "flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-[13px] text-muted",
                      "data-[selected=true]:bg-elevated data-[selected=true]:text-ink",
                    )}
                  >
                    <action.icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{action.label}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>

            <div className="flex items-center gap-3 border-t border-line px-3 py-2 text-[10px] text-faint">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span>esc close</span>
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
