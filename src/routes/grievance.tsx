import { createFileRoute } from "@tanstack/react-router";
import { MarkdownPage } from "@/components/ui/markdown-page";

export const Route = createFileRoute("/grievance")({
  component: () => <MarkdownPage slug="grievance" />,
});