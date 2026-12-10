import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Mail, Server, Database, ExternalLink, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { BrandMark } from "@/components/shell/sidebar";
import { Button } from "@/components/ui/button";

const LAST_UPDATED = "2026-12-11";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  const navigate = useNavigate();
  return (
    <main className="min-h-dvh bg-canvas text-ink px-4 py-10 md:px-12 md:py-16">
      <article className="mx-auto max-w-3xl space-y-10">
        <header className="space-y-3">
          <BrandMark className="h-10 w-10 text-xl mx-auto" />
          <h1 className="text-center text-3xl md:text-4xl font-semibold tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-center text-muted">
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        <section className="space-y-4 rounded-xl bg-surface p-6 hairline">
          <h2 className="flex items-center gap-2 text-lg font-medium">
            <ShieldCheck className="h-5 w-5 text-ok" />
            Summary
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            App Router is a <strong>local-first</strong> AI chat application. By default, all models run on your own
            hardware via Ollama or in your browser via WebGPU. Your conversations, model files, and hardware data
            never leave your device unless you explicitly opt in to the cloud provider.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">1. Data Controller</h2>
          <p className="text-sm leading-relaxed text-muted">
            App Router (<a href="https://github.com/motherskitchenblr2/App-Router" className="underline" target="_blank" rel="noopener">GitHub</a>),
            operated by the repository maintainers. Contact: <a href="mailto:privacy@app-router.example.com" className="underline">privacy@app-router.example.com</a>
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">2. Data We Process</h2>
          <div className="space-y-2 text-sm leading-relaxed text-muted">
            <div className="flex items-start gap-2">
              <Database className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <strong>Conversations & Messages:</strong> Content you send and receive in chat. Stored on the app server
                (Postgres/PGLite) scoped to your user identity.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Server className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <strong>Model Preferences:</strong> Selected provider, model ID, context length, thinking level, autonomy mode.
                Stored in <code>user_settings</code> table.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Server className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <strong>Ollama Base URL:</strong> Your local Ollama server address. Stored in browser <code>localStorage</code>
                only — never sent to our server.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Server className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <strong>Device Probe Data:</strong> RAM, CPU cores, GPU vendor/architecture, storage quota, battery, platform.
                Collected <strong>only when you visit the Device Adviser page</strong>, processed locally in your browser,
                and cached in memory for the session. Not persisted to our database.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <strong>Authentication Data (when enabled):</strong> Email, name, profile image from the auth broker.
                Stored in Better Auth tables. <strong>Auth is disabled by default</strong> (shared prototype mode).
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">3. Purposes & Legal Basis (DPDP §6–§8)</h2>
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-line">
                <th className="pb-2 font-medium">Purpose</th>
                <th className="pb-2 font-medium">Data</th>
                <th className="pb-2 font-medium">Legal Basis</th>
              </tr>
            </thead>
            <tbody className="text-muted">
              <tr className="border-b border-line/50">
                <td className="py-2">Provide chat functionality</td>
                <td>Conversations, messages, model prefs</td>
                <td>Contract performance (you use the app)</td>
              </tr>
              <tr className="border-b border-line/50">
                <td className="py-2">Persist your settings</td>
                <td>Provider, model, context, autonomy</td>
                <td>Legitimate interest (usability)</td>
              </tr>
              <tr className="border-b border-line/50">
                <td className="py-2">Recommend suitable models</td>
                <td>Device probe (RAM, GPU, cores)</td>
                <td>Consent (only on Device Adviser visit)</td>
              </tr>
              <tr className="border-b border-line/50">
                <td className="py-2">Cloud fallback (opt-in)</td>
                <td>Messages sent to xAI API</td>
                <td>Explicit consent (you select cloud model)</td>
              </tr>
              <tr className="border-b border-line/50">
                <td className="py-2">Security & abuse prevention</td>
                <td>Rate-limit keys, auth logs</td>
                <td>Legitimate interest (service integrity)</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">4. Cloud Provider (xAI) — Opt-In Only</h2>
          <p className="text-sm leading-relaxed text-muted">
            The <strong>Grok cloud (xAI)</strong> model is <strong>never called automatically</strong>. It is only used when you
            explicitly select it in the model picker. When used:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm leading-relaxed text-muted">
            <li>Your messages are sent to <code>api.x.ai</code> (US) using the app owner's paid API key.</li>
            <li>The request is rate-limited (20 calls / 10 min per user) and capped at 1,024 output tokens.</li>
            <li>The response includes a warning: <em>"This response was generated using the app owner's paid xAI key — your conversation left this device."</em></li>
            <li>No conversation data is stored by xAI beyond their standard API logging.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">5. Data Retention</h2>
          <ul className="list-disc list-inside space-y-1 text-sm leading-relaxed text-muted">
            <li><strong>Conversations & Messages:</strong> Retained until you delete them. No automatic expiry.</li>
            <li><strong>Device Probe:</strong> Session-only (memory), cleared on tab close.</li>
            <li><strong>Ollama URL:</strong> Persists in your browser <code>localStorage</code> until cleared.</li>
            <li><strong>Auth Data (when enabled):</strong> Retained per Better Auth defaults; deleted on account deletion.</li>
          </ul>
          <p className="text-sm leading-relaxed text-muted">
            <strong>Right to erasure:</strong> Use the "Clear prototype workspace" button in Settings (deletes all your
            conversations) or contact us for selective deletion.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">6. Your Rights (DPDP §11–§14)</h2>
          <div className="space-y-3 text-sm leading-relaxed text-muted">
            <div className="flex items-start gap-2">
              <ArrowRight className="h-4 w-4 shrink-0 mt-0.5 text-ok" />
              <div><strong>Access:</strong> Request a copy of your data (conversations, settings, device probe logs).</div>
            </div>
            <div className="flex items-start gap-2">
              <ArrowRight className="h-4 w-4 shrink-0 mt-0.5 text-ok" />
              <div><strong>Correction:</strong> Update your model preferences in Settings.</div>
            </div>
            <div className="flex items-start gap-2">
              <ArrowRight className="h-4 w-4 shrink-0 mt-0.5 text-ok" />
              <div><strong>Erasure:</strong> Delete individual conversations or clear the entire workspace.</div>
            </div>
            <div className="flex items-start gap-2">
              <ArrowRight className="h-4 w-4 shrink-0 mt-0.5 text-ok" />
              <div><strong>Portability:</strong> Export conversations as JSON/Markdown (feature in development).</div>
            </div>
            <div className="flex items-start gap-2">
              <ArrowRight className="h-4 w-4 shrink-0 mt-0.5 text-ok" />
              <div><strong>Withdraw Consent:</strong> Disable cloud provider, avoid Device Adviser, clear localStorage.</div>
            </div>
            <div className="flex items-start gap-2">
              <ArrowRight className="h-4 w-4 shrink-0 mt-0.5 text-ok" />
              <div><strong>Grievance:</strong> Contact our Grievance Officer (see below) — 24h acknowledgment, 15-day resolution.</div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">7. Cross-Border Transfers</h2>
          <ul className="list-disc list-inside space-y-1 text-sm leading-relaxed text-muted">
            <li><strong>Database (Neon Postgres):</strong> Region depends on deployment (may be US/EU). Standard Contractual Clauses apply.</li>
            <li><strong>xAI API:</strong> United States. Transfer based on your explicit consent when selecting the cloud model.</li>
            <li><strong>Local models (Ollama/WebGPU):</strong> Never leave your device.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">8. Security</h2>
          <ul className="list-disc list-inside space-y-1 text-sm leading-relaxed text-muted">
            <li>TLS 1.2+ enforced (Vercel)</li>
            <li>Row-level isolation: every query scoped to <code>user_id</code></li>
            <li>CSRF protection on all mutating server functions</li>
            <li>Rate limiting on cloud endpoints</li>
            <li>Input validation via Zod on all server functions</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">9. Children's Privacy (DPDP §9)</h2>
          <p className="text-sm leading-relaxed text-muted">
            App Router is not directed at children under 18. We do not knowingly collect data from minors.
            If you believe a child has provided personal data, contact our Grievance Officer for deletion.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">10. Grievance Officer (IT Rules 2021 Rule 4(1))</h2>
          <div className="rounded-xl bg-surface p-6 hairline">
            <p className="text-sm leading-relaxed text-muted">
              <strong>Name:</strong> [Grievance Officer Name]<br />
              <strong>Email:</strong> <a href="mailto:grievance@app-router.example.com" className="underline">grievance@app-router.example.com</a><br />
              <strong>Address:</strong> [India Office Address]<br />
              <strong>Phone:</strong> [India Phone Number]
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              <strong>SLA:</strong> Acknowledgment within 24 hours. Resolution within 15 days.
            </p>
            <Button
              variant="secondary"
              className="mt-4"
              onClick={() => navigate({ to: "/grievance" })}
            >
              <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
              File a Grievance
            </Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">11. Changes to This Policy</h2>
          <p className="text-sm leading-relaxed text-muted">
            We will update the <code>LAST_UPDATED</code> date above. Material changes will be announced in-app
            and via the repository's release notes. Continued use constitutes acceptance.
          </p>
        </section>

        <footer className="pt-8 border-t border-line text-center text-sm text-faint">
          <Link to="/terms" className="underline hover:text-ink">Terms of Service</Link> ·{' '}
          <Link to="/grievance" className="underline hover:text-ink">Grievance Portal</Link>
        </footer>
      </article>
    </main>
  );
}
