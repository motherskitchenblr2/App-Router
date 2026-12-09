# Code-Level Compliance Review — App Router (India Focus)

**Review date:** 2026-12-09
**Scope:** Source code audit for DPDP 2023, IT Act 2000, RPWD Act 2016, Consumer Protection Act 2019
**Build:** `ee34597` (https://app-router-ui.vercel.app)

---

## 1. Privacy & Data Protection (DPDP 2023) — Code Level

### 1.1 Data Minimisation & Purpose Limitation (§6, §8)

| Code Location | Data Collected | Purpose Declared in Code | DPDP Risk |
| --- | --- | --- | --- |
| `src/lib/device-adviser/probe.ts` | RAM, cores, GPU vendor/arch, storage quota, battery, platform, touch, network type | `recommend()` uses for model matching | **Medium** — Probe runs automatically on `/device-adviser` visit; no consent, no notice, data cached in module memory (`_cachedProbe`) |
| `src/lib/ai/providers/ollama.ts` | `localStorage` key `grok-ai:ollama-base` (user's Ollama URL) | Connect to local Ollama | **Low** — User-initiated via settings; local-only |
| `src/lib/chat-store.ts` + server fns | Conversations, messages, model choices, provider IDs | Persist chat history | **High** — No retention policy, no TTL, no user-facing notice at first message |
| `src/lib/auth/client.ts` | `sessionStorage` key `grok-auth.bearer-token` | Live-preview auth | **Low** — Preview-only, partitioned cookies |
| `src/lib/server/cloud.ts` | User messages → xAI API (owner's paid key) | Cloud chat opt-in | **High** — No cost warning in UI; rate-limited but no consent record |

**Missing:** No `purpose` field in DB schema, no consent log, no data map.

### 1.2 Consent Framework (§6, §7)

```typescript
// NOWHERE in codebase:
- Consent record schema (user_id, purpose, granted_at, withdrawn_at, version)
- Granular consent toggles (analytics, cloud, device-scan, marketing)
- Consent withdrawal API
- Consent versioning for policy updates
```

**Current state:** Zero consent infrastructure. All processing relies on "legitimate interest" or implicit consent — **not valid under DPDP §6** for sensitive conversational data.

### 1.3 Data Principal Rights (§11–14) — Code Gaps

| Right | Required Code | Status |
| --- | --- | --- |
| **Access** | `GET /api/export/:conversationId` returning JSON/MD | ❌ Planned (#5), not built |
| **Erasure** | `DELETE /api/conversations/:id` + verification flow | ⚠️ `deleteConversation` exists but no UI confirmation, no selective erasure proof |
| **Portability** | Standardised export format (JSON Schema) + import | ❌ Planned (#6) |
| **Correction** | Messages immutable; only `replaceMessages` for full thread | ❌ No per-message edit |
| **Grievance** | `/grievance` route + ticket API + SLA tracker | ❌ Missing |

### 1.4 Retention & Deletion (§8(5))

```sql
-- Current schema (migrations/0000_init.sql):
create table conversations (...);  -- NO created_at TTL, NO retention_policy column
create table messages (...);       -- NO auto-expiry
```

**No:** automated retention, user-configurable TTL, deletion verification, anonymisation pipeline.

### 1.5 Cross-Border Transfer (§16)

```typescript
// src/lib/db.ts — Neon (Postgres) connection
const databaseUrl = process.env.DATABASE_URL; // Could be US/EU region

// src/lib/server/cloud.ts — xAI API
const apiKey = process.env.XAI_API_KEY; // US endpoint
```

**No:** Region pinning, SCC references, adequacy decision documentation, transfer impact assessment.

---

## 2. Dark Patterns in Code (Consumer Protection Act 2019 §2(28))

### 2.1 Misleading Affordance — Login Page

```tsx
// src/routes/login.tsx:18
<p className="mt-2 text-sm leading-relaxed text-muted">
  Free, open-source AI that runs on <span className="text-ink">your</span> device.
  Sign in to sync conversations across machines.   // ← PROMISES FEATURE
</p>

// Lines 27–33: But authEnabled is FALSE in production
{authEnabled ? (
  GROK_PROVIDERS.map(...)
) : (
  <p className="text-center text-sm text-faint">Sign-in is disabled on this build.</p>  // ← CONTRADICTION
)}
```

**Violation:** "Sign in to sync" is a **dark pattern (false promise)** — the feature is disabled but the copy remains.

### 2.2 Forced Public Workspace (Auth-Off Default)

```typescript
// src/lib/auth/verify.server.ts
export async function requireUserId(bearerToken?: string): Promise<string> {
  if (!authConfigured) return "dev-user";  // ← ALL VISITORS SHARE ONE ID
  // ...
}
```

**Violation:** No notice at first visit that **all chats are public/shared**. No opt-out, no per-session namespace.

### 2.3 Hidden Cloud Costs

```typescript
// src/lib/auth/providers.ts — xAI provider
{
  id: "xai",
  label: "xAI (cloud)",
  kind: "cloud",
  uncapped: false,  // ← Only signal
  needsSetup: false,
  setupHint: "Uses the app owner's xAI key — capped and paid.",
  openSource: false,
}
```

**Violation:** User sees "capped" badge but **no upfront cost warning** before first cloud call. No "this uses owner's paid quota" modal.

---

## 3. Accessibility (RPWD Act 2016, GIGW 3.0, WCAG 2.1 AA)

### 3.1 Strengths (Code-Level)

| Feature | Implementation |
| --- | --- |
| **ARIA labels** | Extensive `aria-label`, `aria-expanded`, `aria-selected`, `aria-live` across components |
| **Focus management** | `command-palette.tsx` restores focus on close; `setup-hint.tsx` uses `role="status" aria-live="polite"` |
| **Keyboard nav** | Tab indexes on tabs, `Enter` activation, `Escape` close |
| **Semantic HTML** | `<button type="button">`, `<nav>`, `<main>`, `<header>`, `<dialog>` via Radix |
| **Colour tokens** | CSS variables (`text-ink`, `bg-surface`, `border-danger`) — supports high-contrast override |

### 3.2 Gaps (WCAG 2.1 AA Failures)

| Criterion | Code Location | Issue |
| --- | --- | --- |
| **1.4.3 Contrast (AA)** | Tailwind `text-faint`, `text-muted` on `bg-surface` | No contrast ratio verification in CI; amber hint (`bg-amber-50/80 text-amber-900`) may fail |
| **2.1.1 Keyboard** | `src/components/chat/composer.tsx` | File attach button (`aria-label="Add files"`) — no keyboard shortcut visible |
| **2.4.3 Focus Order** | `src/components/shell/titlebar.tsx` | Tab order: Home → Sidebar → Tabs → New → Command Palette → Device Adviser → Theme → Settings — logical but untested |
| **3.2.2 On Input** | `SetupHint` auto-navigates on action click | `navigate({ to: href })` on button click — acceptable but no confirmation for destructive actions |
| **4.1.2 Name/Role/Value** | `ModelPicker` dropdown | Uses `<div>` + click outside to close — not a native `<select>` or `<menu>`; screen readers may not announce state |
| **1.3.1 Info/Relationships** | `MessageItem` reasoning chip | `aria-expanded` on button but no `aria-controls` linking to reasoning panel |

### 3.3 Missing Accessibility Infrastructure

```typescript
// NO: Automated a11y testing in CI
// NO: axe-core / jest-axe integration
// NO: Color contrast audit script
// NO: Screen-reader test suite
// NO: Reduced-motion media query handling (though CSS has `prefers-reduced-motion` support via tailwind-animate)
```

---

## 4. IT Act / Intermediary Guidelines 2021 — Code Gaps

### 4.1 Grievance Officer (Rule 4(1))

```typescript
// NOWHERE:
// - Grievance officer contact in code/config
// - /grievance route with ticket submission
// - 24h acknowledgment automation
// - 15-day resolution tracker
```

### 4.2 Content Removal (Rule 3(1)(j))

```typescript
// No reporting mechanism for:
// - Non-consensual intimate imagery
// - CSAM
// - Misinformation (if applicable)
```

### 4.3 Monthly Compliance Report (Rule 4(4))

```typescript
// No automated report generation for:
// - Complaints received/actioned
// - Content removed
// - Government orders complied with
```

---

## 5. Security Safeguards (§8(5) DPDP) — Code Review

| Measure | Code Evidence | Status |
| --- | --- | --- |
| **Encryption at rest** | Neon (managed); PGLite = browser memory (no encryption) | ⚠️ Partial |
| **Encryption in transit** | Vercel TLS 1.2+; local Ollama = HTTP (user responsibility) | ✅ Platform |
| **Access control** | `authMiddleware` + `user_id` scoping on every query | ✅ Row-level |
| **Input validation** | Zod validators on all server fns; `sanitizeMessages` in cloud.ts | ✅ Strong |
| **Rate limiting** | In-memory `callLog` Map (cold-start reset) + authMiddleware CSRF | ⚠️ Not persistent |
| **Audit logging** | `console.log("[audit] clearWorkspace", ...)` only | ❌ No structured log store |
| **Breach detection** | None | ❌ Missing |

---

## 6. Actionable Code Changes (Priority Order)

### P0 — Deploy Blockers for India

| # | File | Change | Effort |
| --- | --- | --- | --- |
| 1 | `src/routes/login.tsx:18` | Remove "Sign in to sync" or wrap in `{authEnabled && ...}` | 15 min |
| 2 | `src/lib/auth/verify.server.ts` | Add comment + consider per-session namespace for dev-user | 30 min |
| 3 | `src/lib/server/cloud.ts` | Add `xaiChat` response field `warning: "Uses owner's paid xAI key — your prompt leaves this device"` | 30 min |
| 4 | `src/components/chat/composer.tsx` | Show cloud-cost warning toast before first xAI call (check `modelId` + provider) | 1 hour |
| 5 | New: `src/routes/privacy.tsx`, `terms.tsx`, `grievance.tsx` | Minimal DPDP-compliant pages with officer contact | 2 days |

### P1 — Rights Infrastructure

| # | File | Change | Effort |
| --- | --- | --- | --- |
| 6 | `migrations/0001_retention.sql` | Add `retention_days` to conversations, `deleted_at` soft-delete, cron job | 1 week |
| 7 | `src/lib/server/conversations.ts` | Add `exportConversation(id)` server fn returning JSON/MD | 3 days |
| 8 | `src/lib/server/conversations.ts` | Add `importConversation(json)` with dedupe + validation | 3 days |
| 9 | `src/components/shell/settings-dialog.tsx` | Add "Data & Privacy" section: Export, Delete account, Consent toggles | 2 days |
| 10 | New: `src/lib/consent.ts` | Consent record schema + `grantConsent/withdrawConsent` helpers | 2 days |

### P2 — Accessibility Hardening

| # | File | Change | Effort |
| --- | --- | --- | --- |
| 11 | `package.json` | Add `axe-core`, `jest-axe`; add `npm run test:a11y` | 1 day |
| 12 | `src/components/chat/model-picker.tsx` | Convert dropdown to Radix `Select` or `Menu` for proper ARIA | 2 days |
| 13 | `src/components/ui/setup-hint.tsx` | Add `aria-controls` linking to target element | 30 min |
| 14 | CI | Add `npm run test:a11y` gate; fail on violations | 1 day |

---

## 7. Compliance Checklist (Code-Level)

```
[ ] Privacy Policy page exists and linked
[ ] Terms of Service page exists and accepted on first visit
[ ] Grievance Officer page with contact + ticket form
[ ] Consent banner with granular toggles (analytics, cloud, device-scan)
[ ] Consent record persisted per user per purpose
[ ] Consent withdrawal as easy as giving (one-click in settings)
[ ] Retention policy column in DB + automated cleanup job
[ ] Export conversation API (JSON/MD) + UI button
[ ] Import conversation API + validation
[ ] Selective erasure API + verification flow
[ ] Age gate on first visit (if targeting <18)
[ ] Cross-border transfer disclosed (Neon region, xAI SCCs)
[ ] Breach notification runbook + 72h automation
[ ] Accessibility statement page (WCAG 2.1 AA)
[ ] Automated a11y tests in CI (axe-core)
[ ] Color contrast audit passing
[ ] Login copy fixed (no "sync" promise when auth off)
[ ] Cloud cost warning before xAI call
[ ] Shared workspace notice at first visit
[ ] Legal links in Settings + Footer
[ ] CI gate: `npm run check:legal` (routes exist, links work)
```

---

**Summary:** The codebase is **architecturally clean** (row-level isolation, local-first, no trackers) but **legally non-compliant for India** due to missing consent framework, rights infrastructure, legal pages, and three dark patterns in active code. **15 code changes** listed above to reach minimum viable compliance.

**Next step:** Create legal routes + consent infra (P0) → Rights APIs (P1) → A11y hardening (P2).