import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { BrandMark } from "@/components/shell/sidebar";

const LAST_UPDATED = "2026-12-11";

export const Route = createFileRoute("/terms")({
  component: TermsOfService,
});

function TermsOfService() {
  return (
    <main className="min-h-dvh bg-canvas text-ink px-4 py-10 md:px-12 md:py-16">
      <article className="mx-auto max-w-3xl space-y-10">
        <header className="space-y-3">
          <BrandMark className="h-10 w-10 text-xl mx-auto" />
          <h1 className="text-center text-3xl md:text-4xl font-semibold tracking-tight">
            Terms of Service
          </h1>
          <p className="text-center text-muted">
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        <section className="space-y-4 rounded-xl bg-surface p-6 hairline">
          <h2 className="flex items-center gap-2 text-lg font-medium">
            <ShieldCheck className="h-5 w-5 text-ok" />
            Agreement to Terms
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            By accessing or using App Router (<strong>"the Service"</strong>), you agree to be bound by these Terms of
            Service (<strong>"Terms"</strong>). If you disagree with any part, you may not use the Service.
            These Terms constitute a legally binding agreement between you and the App Router maintainers.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">1. Description of Service</h2>
          <p className="text-sm leading-relaxed text-muted">
            App Router is a <strong>free, open-source</strong> web application for AI-powered chat. It enables you to:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm leading-relaxed text-muted">
            <li>Run local AI models via Ollama (your hardware, your data)</li>
            <li>Run models in-browser via WebGPU (Transformers.js)</li>
            <li>Connect to OpenAI-compatible local servers (LM Studio, llama.cpp, vLLM)</li>
            <li><strong>Opt in</strong> to a cloud fallback (xAI Grok) — rate-limited, paid by the app owner</li>
            <li>Scan your device hardware for model recommendations (Device Adviser)</li>
            <li>Persist conversations, settings, and preferences</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">2. Your Responsibilities</h2>
          <ul className="list-disc list-inside space-y-1 text-sm leading-relaxed text-muted">
            <li><strong>Legal Compliance:</strong> Use the Service only for lawful purposes. Do not generate illegal content, infringe IP, or violate applicable laws.</li>
            <li><strong>No Abuse:</strong> Do not attempt to circumvent rate limits, probe infrastructure, or reverse-engineer the cloud endpoint.</li>
            <li><strong>Shared Workspace Notice:</strong> When authentication is disabled (default), <strong>all visitors share one workspace</strong>. Do not paste personal, sensitive, or confidential data.</li>
            <li><strong>Local Models:</strong> You are responsible for the models you pull via Ollama and their license compliance.</li>
            <li><strong>Cloud Opt-In:</strong> Selecting the xAI cloud model sends your messages to a US API using the app owner's paid key. You acknowledge this transfer.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">3. Intellectual Property</h2>
          <ul className="list-disc list-inside space-y-1 text-sm leading-relaxed text-muted">
            <li><strong>App Code:</strong> Licensed under MIT (see <a href="https://github.com/motherskitchenblr2/App-Router" className="underline" target="_blank" rel="noopener">GitHub</a>).</li>
            <li><strong>Models:</strong> All recommended models are open-source (Apache-2.0, MIT, Llama, Gemma terms). You comply with their respective licenses.</li>
            <li><strong>Your Content:</strong> You retain ownership of your conversations. We claim no rights over them.</li>
            <li><strong>Feedback:</strong> Suggestions you provide may be used freely without compensation.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">4. Disclaimers & No Warranties</h2>
          <p className="text-sm leading-relaxed text-muted">
            The Service is provided <strong>"AS IS"</strong> and <strong>"AS AVAILABLE"</strong> without warranties of any kind:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm leading-relaxed text-muted">
            <li>No guarantee of uptime, accuracy, or suitability for any purpose</li>
            <li>AI outputs may be incorrect, biased, or inappropriate — verify before relying</li>
            <li>Local model performance depends entirely on your hardware</li>
            <li>Cloud provider (xAI) may change terms, pricing, or availability without notice</li>
            <li>No warranty that the Service will be uninterrupted, error-free, or secure</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">5. Limitation of Liability</h2>
          <p className="text-sm leading-relaxed text-muted">
            To the maximum extent permitted by law, the App Router maintainers shall not be liable for any indirect,
            incidental, special, consequential, or punitive damages, including loss of data, profits, or goodwill,
            arising from your use of the Service. Total liability shall not exceed <strong>INR 1,000</strong> (or
            equivalent).
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">6. Indemnification</h2>
          <p className="text-sm leading-relaxed text-muted">
            You agree to indemnify and hold harmless the maintainers from any claims, damages, or expenses (including
            legal fees) arising from your use of the Service, violation of these Terms, or infringement of third-party rights.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">7. Governing Law & Dispute Resolution</h2>
          <ul className="list-disc list-inside space-y-1 text-sm leading-relaxed text-muted">
            <li><strong>Governing Law:</strong> Laws of the Republic of India.</li>
            <li><strong>Jurisdiction:</strong> Exclusive jurisdiction of courts in [City, State], India.</li>
            <li><strong>Dispute Resolution:</strong> Good-faith negotiation → mediation (India) → binding arbitration (India).</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">8. Termination</h2>
          <p className="text-sm leading-relaxed text-muted">
            We may suspend or terminate your access at any time for breach of these Terms. You may stop using the
            Service at any time. Provisions that should survive (IP, disclaimers, liability, governing law) will survive.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">9. Changes to Terms</h2>
          <p className="text-sm leading-relaxed text-muted">
            We may update these Terms. The <code>LAST_UPDATED</code> date will change. Material changes will be
            announced in-app. Continued use after changes constitutes acceptance.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">10. Contact</h2>
          <p className="text-sm leading-relaxed text-muted">
            Questions about these Terms:
            <a href="mailto:legal@app-router.example.com" className="underline">legal@app-router.example.com</a>
          </p>
        </section>

        <footer className="pt-8 border-t border-line text-center text-sm text-faint">
          <Link to="/privacy" className="underline hover:text-ink">Privacy Policy</Link> ·{' '}
          <Link to="/grievance" className="underline hover:text-ink">Grievance Portal</Link>
        </footer>
      </article>
    </main>
  );
}
