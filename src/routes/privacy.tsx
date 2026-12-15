import { createFileRoute } from "@tanstack/react-router";
import { MarkdownPage } from "@/components/ui/markdown-page";

export const Route = createFileRoute("/privacy")({
  component: () => <MarkdownPage slug="privacy" />,
});