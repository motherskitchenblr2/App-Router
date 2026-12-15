import { createFileRoute } from "@tanstack/react-router";
import { MarkdownPage } from "@/components/ui/markdown-page";

export const Route = createFileRoute("/terms")({
  component: () => <MarkdownPage slug="terms" />,
});