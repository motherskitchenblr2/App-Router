# India Web Compliance Audit — App Router

**Audit date:** 2026-12-09
**App:** App Router (https://app-router-ui.vercel.app)
**Repo:** https://github.com/motherskitchenblr2/App-Router
**Auditor:** Automated scan + manual code review

---

## Executive Summary

| Area | Status | Risk Level |
| --- | --- | --- |
| **Legal pages** | ❌ **Missing all mandatory pages** | Critical |
| **Dark patterns** | ⚠️ **3 patterns detected** | High |
| **DPDP compliance** | ⚠️ **Partial — gaps in consent, retention, rights** | High |

**Bottom line:** The app ships **zero legal pages**, has **no consent framework**, and stores personal data without DPDP-mandated notice or user rights. Deploying to Indian users in current state is **non-compliant**.

---

## 1. Missing Legal Pages (IT Act 2000 + DPDP 2023 + Consumer Protection 2019)

| Required Page | Status | Legal Basis | Notes |
| --- | --- | --- | --- |
| **Privacy Policy** | ❌ Missing | DPDP §8, IT Act §43A, Consumer Protection (E-Commerce) Rules 2020 | Must disclose: data categories, purposes, legal basis, retention, third parties, rights, DPO contact, cross-border transfer |
| **Terms of Service / User Agreement** | ❌ Missing | IT Act §2(w), Consumer Protection Act 2019 §2(47), Intermediary Guidelines 2021 | Must include: acceptable use, IP, liability limits, dispute resolution, governing law (India), grievance officer |
| **Cookie / Tracking Policy** | ❌ Missing | DPDP §6 (consent), IT Act §69 (intermediary duties) | Even though app uses localStorage for bearer token, sessionStorage for auth, and no third-party cookies — a policy explaining *what* is stored and *why* is required |
| **Grievance Officer Details** | ❌ Missing | IT (Intermediary Guidelines) Rules 2021 Rule 4(1) | Name, email, phone, address of India-resident grievance officer; 24h acknowledgment, 15-day resolution |
| **Data Protection Officer (DPO) Contact** | ❌ Missing | DPDP §10 | Required if "significant data fiduciary" — at minimum publish a contact for data protection queries |
| **Children's Privacy Addendum** | ❌ Missing | DPDP §9 | Verifiable parental consent for <18; age-gating if app targets minors |
| **Accessibility Statement** | ❌ Missing | RPWD Act 2016, GIGW 3.0 | WCAG 2.1 AA compliance declaration |
| **Refund / Cancellation Policy** | N/A | Consumer Protection (E-Commerce) Rules 2020 | App is free; no paid tiers currently |

**No route files exist for any of the above.** No `/privacy`, `/terms`, `/cookies`, `/legal`, `/grievance` routes in `src/routes/`.

---

## 2. Dark Patterns Detected (Consumer Protection Act 2019 §2(28) + ASCI Guidelines)

| Pattern | Location | Evidence | Severity |
| --- | --- | --- | --- |
| **Forced Continuity (Auth-off = shared workspace)** | `src/lib/auth/verify.server.ts`, `src/lib/auth/middleware.ts` | `VITE_AUTH_ENABLED=false` → all visitors share `dev-user` workspace; no opt-out, no notice that chats are visible to everyone | **High** — users cannot know their data is public by default |
| **Hidden Costs (Cloud xAI opt-in)** | `src/lib/auth/providers.ts`, `src/lib/server/cloud.ts` | xAI provider labeled "cloud" with "capped" badge but no upfront disclosure that it uses a paid owner key; cloud call gated behind same-site check but no cost warning | **Medium** — "uncapped local" vs "capped cloud" distinction exists but pricing opaque |
| **Trick Wording ("Sign in to sync")** | `src/routes/login.tsx:18` | Login page says "Sign in to sync conversations across machines" but auth is **disabled by default** (`VITE_AUTH_ENABLED=false`); the button renders but shows "Sign-in is disabled on this build" — misleading affordance | **Medium** — UI promises a feature that doesn't exist in production |

**Not found (good):**
- No pre-ticked consent boxes
- No roach motel (sign-out works via `sign-out-plan.mjs`)
- No confirmshaming
- No disguised ads
- No nagging for permissions

---

## 3. DPDP (Digital Personal Data Protection Act, 2023) Risk Assessment

### 3.1 Lawful Basis & Consent (§6, §7)

| Requirement | Current State | Gap |
| --- | --- | --- |
| **Valid consent** (free, specific, informed, unconditional) | ❌ None | No consent banner, no granular toggles, no record of consent |
| **Consent for each purpose** | ❌ None | Conversations, model preferences, device scans, analytics — all bundled |
| **Withdrawal as easy as giving** | ❌ None | No "Manage Consent" UI; clearing workspace deletes data but doesn't revoke processing basis |
| **Parental consent for <18** | ❌ None | No age gate; `DEV_USER` has email `dev@example.com` — could be minor |

### 3.2 Notice & Transparency (§8)

| Requirement | Current State | Gap |
| --- | --- | --- |
| **Privacy notice at collection** | ❌ Missing | No notice when user sends first message, enables cloud provider, or runs Device Adviser |
| **Data categories & purposes** | ❌ Undocumented | Stores: conversations (content), model choices, provider URLs, device specs (GPU/RAM), auth identifiers |
| **Retention periods** | ❌ None | `conversations` and `messages` tables have no TTL; only manual "Clear workspace" |
| **Third-party sharing** | ⚠️ Partial | xAI cloud calls documented in code but not in user-facing notice; Device Adviser sends hardware fingerprint to local logic only |
| **Cross-border transfer** | ⚠️ Undeclared | Neon (Postgres) may be in US/EU; xAI API is US; no Standard Contractual Clauses or adequacy decision cited |

### 3.3 Data Principal Rights (§11–14)

| Right | Implementation | Gap |
| --- | --- | --- |
| **Access** | ❌ None | No "Download my data" button; export feature (#5) planned but not built |
| **Correction** | ❌ None | Messages immutable once sent; only "regenerate" creates new assistant turn |
| **Erasure** | ⚠️ Partial | "Clear workspace" deletes all conversations for shared `dev-user` — no selective erasure, no verification |
| **Portability** | ❌ None | Export (#5) and import (#6) planned; not implemented |
| **Grievance redressal** | ❌ None | No contact form, no grievance officer, no ticketing |
| **Nomination** | ❌ None | DPDP §14 — no nominee assignment for death/incapacity |

### 3.4 Security Safeguards (§8(5))

| Measure | Current State | Notes |
| --- | --- | --- |
| **Encryption at rest** | ⚠️ Platform-dependent | Neon provides encryption; PGLite (WASM) stores in browser memory — no app-level encryption |
| **Encryption in transit** | ✅ Enforced | Vercel TLS 1.2+; local Ollama HTTP (user responsibility) |
| **Access control** | ✅ Row-level | `user_id` scoping on every query via `authMiddleware` |
| **Breach notification** | ❌ None | No incident response plan, no 72h notification to DPB/user |

### 3.5 Significant Data Fiduciary Obligations (§10)

| Test | Result |
| --- | --- |
| Volume of personal data | Low–Medium (chat content, device specs) |
| Sensitivity | Medium (conversations may reveal health, finance, biometric intent) |
| Risk of harm | Medium (shared workspace = public by default) |
| **Likely classification** | **Not yet "significant"** but close — if Indian user base grows, DPO + DPIA + audit required |

---

## 4. IT Act / Intermediary Guidelines 2021 Gaps

| Rule | Requirement | Status |
| --- | --- | --- |
| **Rule 3(1)(b)** | Publish rules, privacy policy, user agreement | ❌ Missing |
| **Rule 3(1)(c)** | Inform users not to host illegal content | ❌ No acceptable use policy |
| **Rule 3(1)(j)** | Remove non-consensual intimate imagery within 24h | ❌ No reporting mechanism |
| **Rule 4(1)** | Appoint India-resident Grievance Officer | ❌ Missing |
| **Rule 4(4)** | Monthly compliance report | ❌ Not applicable yet (no users) |
| **Rule 5(1)** | First originator traceability (for messaging) | N/A — not a messaging intermediary |

---

## 5. Action Plan (Prioritised)

### Immediate (before any India traffic)

| # | Task | Owner | Effort |
| --- | --- | --- | --- |
| 1 | Add `/privacy` route with DPDP-compliant notice | Legal + Eng | 2 days |
| 2 | Add `/terms` route with governing law (India), liability caps, grievance officer | Legal + Eng | 1 day |
| 3 | Add `/grievance` page with officer contact + ticket form | Legal + Eng | 1 day |
| 4 | Add consent banner for: analytics, cloud provider calls, device scan | Eng | 2 days |
| 5 | Fix "Sign in to sync" copy on login page (auth is off) | Eng | 30 min |
| 6 | Document retention policy; add auto-expiry or user-controlled TTL | Eng | 1 week |

### Short-term (within 30 days)

| # | Task | Owner | Effort |
| --- | --- | --- | --- |
| 7 | Build export/import (#5, #6) for Access + Portability rights | Eng | 1 week |
| 8 | Selective erasure (per conversation) + verification flow | Eng | 3 days |
| 9 | Age gate + parental consent flow if targeting <18 | Eng + Legal | 1 week |
| 10 | Cross-border transfer addendum (Neon region, xAI SCCs) | Legal | 2 days |
| 11 | Accessibility statement (WCAG 2.1 AA) | Eng | 2 days |
| 12 | Breach notification runbook (72h DPB + user) | Security | 2 days |

### Medium-term (before scale)

| # | Task | Owner |
| --- | --- | --- |
| 13 | DPIA if Indian MAU > 100k or sensitive data detected | Legal + Security |
| 14 | Appoint DPO (can be fractional) | Legal |
| 15 | Annual independent audit | Security |

---

## 6. Code References for Fixes

| File | Change Needed |
| --- | --- |
| `src/routes/login.tsx:18` | Remove "Sign in to sync" or guard behind `authEnabled` |
| `src/lib/auth/verify.server.ts` | Add comment: shared workspace = public; consider per-session `localStorage` namespace |
| `src/lib/server/cloud.ts` | Add user-visible warning before xAI call: "This uses a paid cloud key; your prompt leaves your device" |
| `src/components/shell/settings-dialog.tsx` | Add "Legal" section linking to `/privacy`, `/terms`, `/grievance` |
| `src/routes/__root.tsx` | Inject consent banner script (if analytics added) |
| New: `src/routes/privacy.tsx`, `src/routes/terms.tsx`, `src/routes/grievance.tsx` | Create from templates |

---

## 7. Checklist for Launch in India

- [ ] Privacy Policy published and linked in footer
- [ ] Terms of Service published and accepted on first use (clickwrap)
- [ ] Grievance Officer named, contact published, 24h/15d SLA documented
- [ ] Consent banner for each processing purpose (granular, withdrawable)
- [ ] Retention policy published + user-controlled deletion working
- [ ] Export/Import working for Access + Portability
- [ ] Age gate if any feature targets minors
- [ ] Cross-border transfer disclosed (Neon region, xAI)
- [ ] Breach notification runbook tested
- [ ] Accessibility statement (WCAG 2.1 AA)
- [ ] `npm run check:legal` gate added to CI (link checker, required pages exist)

---

**Disclaimer:** This audit is a technical review of the codebase as of 2026-12-09. It is not legal advice. Engage qualified Indian counsel before launching to Indian users.