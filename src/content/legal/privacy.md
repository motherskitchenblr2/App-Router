# Privacy Policy

**Last updated:** 2026-12-11

---

## Summary

App Router is a **local-first** AI chat application. By default, all models run on your own hardware via Ollama or in your browser via WebGPU. Your conversations, model files, and hardware data never leave your device unless you explicitly opt in to the cloud provider.

---

## 1. Data Controller

App Router ([GitHub](https://github.com/motherskitchenblr2/App-Router)), operated by the repository maintainers.

Contact: [privacy@app-router.example.com](mailto:privacy@app-router.example.com)

---

## 2. Data We Process

| Category | Description | Storage |
|---|---|---|
| **Conversations & Messages** | Content you send and receive in chat | App server (Postgres/PGLite), scoped to your user identity |
| **Model Preferences** | Selected provider, model ID, context length, thinking level, autonomy mode | `user_settings` table |
| **Ollama Base URL** | Your local Ollama server address | Browser `localStorage` only — never sent to our server |
| **Device Probe Data** | RAM, CPU cores, GPU vendor/architecture, storage quota, battery, platform | Session-only (memory), cleared on tab close. Collected **only when you visit the Device Adviser page** |
| **Authentication Data** (when enabled) | Email, name, profile image from the auth broker | Better Auth tables. **Auth is disabled by default** (shared prototype mode) |

---

## 3. Purposes & Legal Basis (DPDP §6–§8)

| Purpose | Data | Legal Basis |
|---|---|---|
| Provide chat functionality | Conversations, messages, model prefs | Contract performance (you use the app) |
| Persist your settings | Provider, model, context, autonomy | Legitimate interest (usability) |
| Recommend suitable models | Device probe (RAM, GPU, cores) | Consent (only on Device Adviser visit) |
| Cloud fallback (opt-in) | Messages sent to xAI API | Explicit consent (you select cloud model) |
| Security & abuse prevention | Rate-limit keys, auth logs | Legitimate interest (service integrity) |

---

## 4. Cloud Provider (xAI) — Opt-In Only

The **Grok cloud (xAI)** model is **never called automatically**. It is only used when you explicitly select it in the model picker. When used:

- Your messages are sent to `api.x.ai` (US) using the app owner's paid API key.
- The request is rate-limited (20 calls / 10 min per user) and capped at 1,024 output tokens.
- The response includes a warning: *"This response was generated using the app owner's paid xAI key — your conversation left this device."*
- No conversation data is stored by xAI beyond their standard API logging.

---

## 5. Data Retention

- **Conversations & Messages:** Retained until you delete them. No automatic expiry.
- **Device Probe:** Session-only (memory), cleared on tab close.
- **Ollama URL:** Persists in your browser `localStorage` until cleared.
- **Auth Data** (when enabled): Retained per Better Auth defaults; deleted on account deletion.

**Right to erasure:** Use the "Clear prototype workspace" button in Settings (deletes all your conversations) or contact us for selective deletion.

---

## 6. Your Rights (DPDP §11–§14)

- **Access:** Request a copy of your data (conversations, settings, device probe logs).
- **Correction:** Update your model preferences in Settings.
- **Erasure:** Delete individual conversations or clear the entire workspace.
- **Portability:** Export conversations as JSON/Markdown (feature in development).
- **Withdraw Consent:** Disable cloud provider, avoid Device Adviser, clear `localStorage`.
- **Grievance:** Contact our Grievance Officer — 24h acknowledgment, 15-day resolution.

---

## 7. Cross-Border Transfers

- **Database (Neon Postgres):** Region depends on deployment (may be US/EU). Standard Contractual Clauses apply.
- **xAI API:** United States. Transfer based on your explicit consent when selecting the cloud model.
- **Local models (Ollama/WebGPU):** Never leave your device.

---

## 8. Security

- TLS 1.2+ enforced (Vercel)
- Row-level isolation: every query scoped to `user_id`
- CSRF protection on all mutating server functions
- Rate limiting on cloud endpoints
- Input validation via Zod on all server functions

---

## 9. Children's Privacy (DPDP §9)

App Router is not directed at children under 18. We do not knowingly collect data from minors. If you believe a child has provided personal data, contact our Grievance Officer for deletion.

---

## 10. Grievance Officer (IT Rules 2021 Rule 4(1))

**Name:** [Grievance Officer Name]  
**Email:** [grievance@app-router.example.com](mailto:grievance@app-router.example.com)  
**Address:** [India Office Address]  
**Phone:** [India Phone Number]

**SLA:** Acknowledgment within 24 hours. Resolution within 15 days.

---

## 11. Changes to This Policy

We will update the `LAST_UPDATED` date above. Material changes will be announced in-app and via the repository's release notes. Continued use constitutes acceptance.

---

[Terms of Service](/terms) · [Grievance Portal](/grievance)