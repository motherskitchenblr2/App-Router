import { Markdown } from "@/components/chat/markdown";
import { BrandMark } from "@/components/shell/sidebar";
import { Link } from "@tanstack/react-router";

interface Props {
  slug: "privacy" | "terms" | "grievance";
}

const titles: Record<Props["slug"], string> = {
  privacy: "Privacy Policy",
  terms: "Terms of Service",
  grievance: "Grievance Portal",
};

const privacyContent = import.meta.glob("@/content/legal/privacy.md?raw", { eager: true })["/src/content/legal/privacy.md?raw"] as string;
const termsContent = import.meta.glob("@/content/legal/terms.md?raw", { eager: true })["/src/content/legal/terms.md?raw"] as string;
const grievanceContent = import.meta.glob("@/content/legal/grievance.md?raw", { eager: true })["/src/content/legal/grievance.md?raw"] as string;

const contents: Record<Props["slug"], string> = {
  privacy: privacyContent,
  terms: termsContent,
  grievance: grievanceContent,
};

export function MarkdownPage({ slug }: Props) {
  const title = titles[slug];
  const content = contents[slug];

  return (
    <main className="min-h-dvh bg-canvas text-ink px-4 py-10 md:px-12 md:py-16">
      <article className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-3 text-center">
          <BrandMark className="h-10 w-10 text-xl mx-auto" />
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">{title}</h1>
        </header>
        <div className="prose prose-invert max-w-none text-sm leading-relaxed">
          <Markdown>{content}</Markdown>
        </div>
        <footer className="pt-8 border-t border-line text-center text-sm text-faint">
          <Link to="/privacy" className="underline hover:text-ink">Privacy Policy</Link> ·{' '}
          <Link to="/terms" className="underline hover:text-ink">Terms of Service</Link> ·{' '}
          <Link to="/grievance" className="underline hover:text-ink">Grievance Portal</Link>
        </footer>
      </article>
    </main>
  );
}