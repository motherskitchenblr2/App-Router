import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Mail, Phone, MapPin, Send, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { BrandMark } from "@/components/shell/sidebar";
import { Button } from "@/components/ui/button";
// import { useChatStore } from "@/lib/chat-store";
import { toast } from "sonner";

export const Route = createFileRoute("/grievance")({
  component: GrievancePortal,
});

function GrievancePortal() {
  const [step, setStep] = useState<"form" | "success">("form");
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "privacy",
    subject: "",
    description: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // In production, this would POST to a backend endpoint
    // For now, simulate and log
    await new Promise((r) => setTimeout(r, 1000));

    console.log("[Grievance] Submitted:", {
      ...formData,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
    });

    setSubmitting(false);
    setStep("success");
    toast.success("Grievance submitted. You will receive an acknowledgment within 24 hours.");
  };

  if (step === "success") {
    return (
      <main className="min-h-dvh bg-canvas text-ink px-4 py-10 md:px-12 md:py-16">
        <article className="mx-auto max-w-2xl text-center space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ok/10">
            <CheckCircle className="h-8 w-8 text-ok" />
          </div>
          <h1 className="text-2xl font-semibold">Grievance Submitted</h1>
          <p className="text-muted leading-relaxed">
            Thank you. Your grievance has been received and logged. Our Grievance Officer will acknowledge
            receipt within <strong>24 hours</strong> and aim to resolve it within <strong>15 days</strong>.
          </p>
          <p className="text-sm text-muted">
            Reference: <code className="font-mono bg-surface px-1.5 py-0.5 rounded">GRV-{Date.now().toString(36).toUpperCase()}</code>
          </p>
          <Button onClick={() => setStep("form")} variant="secondary">
            Submit Another
          </Button>
        </article>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-canvas text-ink px-4 py-10 md:px-12 md:py-16">
      <article className="mx-auto max-w-2xl space-y-8">
        <header className="space-y-3 text-center">
          <BrandMark className="h-10 w-10 text-xl mx-auto" />
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Grievance Portal
          </h1>
          <p className="text-muted">
            File a complaint regarding privacy, data protection, or service issues.
            Acknowledgment within 24 hours. Resolution within 15 days (IT Rules 2021).
          </p>
        </header>

        <section className="space-y-4 rounded-xl bg-surface p-6 hairline">
          <h2 className="flex items-center gap-2 text-lg font-medium">
            <ShieldCheck className="h-5 w-5 text-ok" />
            Grievance Officer Details
          </h2>
          <div className="grid gap-3 text-sm text-muted md:grid-cols-2">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" />
              <a href="mailto:grievance@app-router.example.com" className="underline hover:text-ink">
                grievance@app-router.example.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <span>+91-XXXX-XXXXXX</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>[Office Address], [City], [State], India</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-500" />
              <span className="text-amber-600 font-medium">SLA: 24h acknowledgment · 15-day resolution</span>
            </div>
          </div>
        </section>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-xs font-medium text-muted mb-1">
                Full Name <span className="text-danger">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-md bg-canvas px-3 py-2 text-sm text-ink hairline focus:border-line-strong focus:outline-none"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-muted mb-1">
                Email <span className="text-danger">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-md bg-canvas px-3 py-2 text-sm text-ink hairline focus:border-line-strong focus:outline-none"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-medium text-muted mb-1">
              Phone Number (optional)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className="w-full rounded-md bg-canvas px-3 py-2 text-sm text-ink hairline focus:border-line-strong focus:outline-none"
              placeholder="+91-XXXX-XXXXXX"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-xs font-medium text-muted mb-1">
              Category <span className="text-danger">*</span>
            </label>
            <select
              id="category"
              name="category"
              required
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-md bg-canvas px-3 py-2 text-sm text-ink hairline focus:border-line-strong focus:outline-none"
            >
              <option value="privacy">Privacy / Data Protection (DPDP)</option>
              <option value="data_access">Data Access / Portability</option>
              <option value="deletion">Data Deletion / Erasure</option>
              <option value="consent">Consent Withdrawal</option>
              <option value="security">Security Incident</option>
              <option value="accessibility">Accessibility Issue</option>
              <option value="service">Service Quality / Uptime</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="subject" className="block text-xs font-medium text-muted mb-1">
              Subject <span className="text-danger">*</span>
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              value={formData.subject}
              onChange={handleChange}
              className="w-full rounded-md bg-canvas px-3 py-2 text-sm text-ink hairline focus:border-line-strong focus:outline-none"
              placeholder="Brief summary of your grievance"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-xs font-medium text-muted mb-1">
              Description <span className="text-danger">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={6}
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded-md bg-canvas px-3 py-2 text-sm text-ink hairline focus:border-line-strong focus:outline-none resize-y"
              placeholder="Describe your grievance in detail. Include relevant dates, steps to reproduce, and any supporting information."
            />
          </div>

          <div className="rounded-md bg-amber-50/80 border border-amber-200 p-3 text-xs text-amber-900">
            <strong>Note:</strong> Do not include sensitive personal data (passwords, financial details, health information)
            in this form. For urgent security incidents, email security@app-router.example.com directly.
          </div>

          <Button type="submit" disabled={submitting} className="w-full" size="md">
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Submitting…
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Submit Grievance
              </>
            )}
          </Button>
        </form>

        <section className="space-y-3 text-sm text-muted">
          <h3 className="font-medium">What happens next?</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>You receive an automated acknowledgment (this page + email if provided) within 24 hours.</li>
            <li>Our Grievance Officer reviews and categorizes your complaint.</li>
            <li>We investigate and aim to resolve within 15 days.</li>
            <li>You receive a written response with the outcome and any remedial actions.</li>
            <li>If unsatisfied, you may escalate to the Data Protection Board of India.</li>
          </ol>
        </section>

        <footer className="pt-8 border-t border-line text-center text-sm text-faint">
          <a href="/privacy" className="underline hover:text-ink">Privacy Policy</a> ·{' '}
          <a href="/terms" className="underline hover:text-ink">Terms of Service</a>
        </footer>
      </article>
    </main>
  );
}
