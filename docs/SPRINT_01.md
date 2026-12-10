# Sprint 01 — Foundation vanguard

Board owner: Lead Orchestrator. One row per task; the row is the status truth.

- Started: 2026-12-07
- Base: `569ced1` (master)
- Goal: ship four independent P0s with zero file overlap, then open Wave 2.
- Rule: a task is DONE only after merge + Vercel `READY` + smoke + logs.

## Wave 1 — **COMPLETE** (deploy `dpl_9xNfiUCEhrmJRmJHHvRmu8g3Fu2h`)

| # | Task | Squad | Agent | Worktree | Owned files | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 57 | `/api/health` with DB check | Foundation | atlas | `/tmp/opencode/w1-health` | `src/routes/api/health.ts`, `src/lib/server/health.ts`, `scripts/health.test.mjs` | **done** (deploy `dpl_9xNfiUCEhrmJRmJHHvRmu8g3Fu2h`) |
| 132 | Typed env schema at boot | Foundation | beacon | `/tmp/opencode/w1-env` | `src/lib/env.server.ts`, `src/lib/env.server.test.ts`, `package.json` (test script only) | **done** (deploy `dpl_9xNfiUCEhrmJRmJHHvRmu8g3Fu2h`) |
| 8 | Clear prototype workspace + audit line | Data | keeper | `/tmp/opencode/w1-reset` | `src/lib/server/conversations.ts`, `src/components/shell/settings-dialog.tsx`, `src/lib/chat-store.ts`, `scripts/clear-workspace-sql.mjs` (new), `scripts/clear-workspace.test.mjs` (new) | **done** (deploy `dpl_9xNfiUCEhrmJRmJHHvRmu8g3Fu2h`) |
| 24 | Command palette (`Ctrl/⌘+K`) | Chat UX | switchboard | `/tmp/opencode/w1-palette` | `src/components/shell/command-palette.tsx` (new), `src/routes/_app.tsx`, `src/components/shell/titlebar.tsx` | **done** (deploy `dpl_9xNfiUCEhrmJRmJHHvRmu8g3Fu2h`) |

### Why these four

- No shared files. They can run truly in parallel.
- Three are the top of the momentum list (#57, #132, #8); #24 is the next unblocked P0.
- #24 is unblocked, uses an installed dependency (`cmdk`), and takes pressure
  off the shell before responsive work (#88).
- #60, #3, #16, #83, #120, #88 are deliberately **not** in this wave:
  they touch shared server fns, schema, chat streaming, or browser tooling that
  the vanguard would collide with.

### Compliance (P0 — India Deploy Unblocked)

| # | Task | Squad | Status |
| --- | --- | --- | --- |
| 133 | Privacy Policy page (`/privacy`) | Legal/Eng | **done** (deploy `dpl_B5e2B86vtz5QmHeAp3N2H1vRfbyw`) |
| 134 | Terms of Service page (`/terms`) | Legal/Eng | **done** (same deploy) |
| 135 | Grievance Officer page (`/grievance`) | Legal/Eng | **done** (same deploy) |
| 136 | Cookie / Consent banner | Eng | **done** (shared workspace notice + cloud warning toast) |
| 144 | Fix login copy ("Sign in to sync" when auth off) | Eng | **done** (guarded by authEnabled) |
| 145 | Cloud provider cost warning | Eng | **done** (toast + response field) |
| 146 | Legal links in settings/footer | Eng | **done** (footer links on legal pages)

### Wave 3 queue (after Wave 2 merges)

| # | Task | Squad | Dependency | Notes |
| --- | --- | --- | --- | --- |
| 3 | Full-text search (tsvector + PGLite) | Data | Schema migration | **Migration owner, alone in its wave** — adds `tsvector` column, GIN index, search server-fn |
| 1 | Named workspaces/projects | Data | #3 (search uses workspace) | Per-workspace system prompt, switcher in sidebar |
| 2 | Conversation folders + pin/favourite | Data | #1 (workspace first) | Folder CRUD, pinned sort, survives reload |
| 7 | Read-only share links (signed token) | Data | #1, #5 (export) | Tamper-proof, expiry, never writes |
| 5 | Export conversation (MD/JSON) | Data | — | Round-trips through import |
| 6 | Import conversation JSON | Data | #5 | Preview, dedupe, clear errors |
| 10 | Audit log for destructive actions | Data | #8 (clear workspace) | Structured log table, actor=shared |

| 88 | Responsive pass (tablet, ultrawide, safe areas, split view) | Craft | #24, #91 | 360px–ultrawide, notches, split view honoured |
| 71 | Full keyboard nav + focus-trap audit | Craft | #88 | Every flow mouse-free, focus never escapes |
| 75 | Empty/error/skeleton state pass | Craft | #88 | All three states per route, no dead ends |
| 72 | Screen-reader live region for streaming | Craft | #16 (metrics) | Throttled, non-spammy announcements |
| 73 | Reduced-motion + high-contrast modes | Craft | #88 | OS settings respected, persists |

| 83 | Visual regression + screenshot diffs | Craft | Playwright install | CI diffs key routes; intentional changes update baselines |
| 65 | Service worker for offline shell | Perf | #83 (needs CI) | App opens offline, update prompt |
| 66 | Bundle budget check in CI | Perf | #83 | Build fails on budget exceed |
| 67 | Virtualized message list | Perf | #16 (metrics) | 1000-message thread at ~60 fps |
| 68 | Incremental markdown render throttle | Perf | #16 | Streaming stays responsive |
| 70 | Offline draft persistence | Perf | #65 | Half-written prompt survives reload |

| 56 | Prompt-injection guardrails for RAG/tools | Trust | #19 (RAG) | Untrusted content flagged, tool consent still required |
| 121 | Provider circuit breaker + fallback chain | Trust | #16 (metrics) | Failing provider opens circuit, chain falls back |
| 49 | CSP with nonces (report-only → enforce) | Trust | #83 (CI) | Grok injector + PreviewHostBridge must survive |
| 50 | Postgres-backed rate limiting | Trust | #132 (env) | Survives cold starts, covered by tests |
| 51 | Origin/CSRF verification audit | Trust | #60 (payload) | Every mutating server-fn audited + tested |

| 19 | Local document RAG (Transformers.js + IndexedDB) | Chat UX | #3, #56 | Indexing, retrieval, cited answers offline |
| 11 | Side-by-side model compare | Chat UX | #16, #3 | Same prompt → two panes, both persist |
| 13 | Reusable personas / system prompts | Chat UX | #1 | Selectable per thread |
| 14 | Branching tree (edit any message) | Chat UX | #2, #3 | Visible sibling branches, both reachable |
| 15 | Regenerate with different model | Chat UX | #16 | Model swaps for retry, history kept |
| 17 | Context-window usage bar + auto-summarize | Chat UX | #16 | Real budget, summary before truncation |
| 18 | Image/file attachments for vision | Chat UX | #91, #19 | Validates type/size, reaches vision provider |
| 20 | Permissioned tool-calling (local only) | Chat UX | #56, #121 | Schemas, consent, step trace |
| 21 | Opt-in web search (SearXNG) | Chat UX | #56 | Off by default, cited results, instant disable |
| 22 | Sandboxed code execution (Pyodide) | Chat UX | #56, #121 | Isolated worker, consent, timeout |
| 23 | Agent run timeline / step viewer | Chat UX | #20 | Inspect every step/tool/duration |
| 25 | Keyboard shortcut sheet + remappable | Chat UX | #24, #71 | Discoverable sheet, overrides persist |
| 26 | Response rating + local eval log | Chat UX | — | Ratings store locally, export JSON/CSV |
| 27 | Mermaid + LaTeX rendering | Chat UX | — | Safe render, code fallback on parse fail |
| 28 | Voice input (Web Speech) + TTS | Chat UX | #91 | Mic→text, read-aloud stops on route change |
| 29 | Background task queue + resume | Chat UX | #65 | Pulls/runs survive navigation/reload |
| 30 | Chat templates (summarize, ELI5, etc.) | Chat UX | #12 | One-click editable prompt, no auto-send |

### Phase 3 structure

**Wave 3A — Data foundation (schema changes, single owner)**
1. #3 Full-text search — migration + server-fn + PGLite parity
2. #1 Named workspaces — system prompt per workspace, switcher
3. #2 Folders + pins — CRUD, persists
4. #5 Export / #6 Import — round-trip, preview
5. #7 Share links — signed token, expiry, read-only
6. #10 Audit log — structured table, covers #8/#2/#7

**Wave 3B — Craft & A11y (parallel, after 3A merges)**
- #88 Responsive pass (tablet/ultrawide/safe-areas/split)
- #71 Keyboard nav + focus-trap audit
- #75 Empty/error/skeleton states
- #72 Live region for streaming (uses #16 metrics)
- #73 Reduced-motion + high-contrast

**Wave 3C — CI/Perf infrastructure (parallel, after 3B)**
- #83 Visual regression (Playwright install + CI)
- #65 Service worker (offline shell)
- #66 Bundle budget in CI
- #67 Virtualized message list (uses #16)
- #68 Markdown throttle (uses #16)
- #70 Offline draft persistence

**Wave 3D — Trust hardening (after 3C)**
- #49 CSP nonces (report-only → enforce, injector-safe)
- #50 Postgres rate limiting (cold-start safe)
- #51 CSRF/origin audit (every mutating fn)
- #121 Circuit breaker (uses #16 metrics)
- #56 Prompt-injection guardrails (after #19 RAG)

**Wave 3E — Chat UX depth (parallel, after 3A)**
- #19 Local RAG (Transformers.js + IndexedDB)
- #11 Side-by-side compare
- #13 Personas
- #14 Branching tree
- #15 Regenerate different model
- #17 Context bar + auto-summarize
- #18 Attachments for vision
- #20 Tool-calling framework
- #21 Web search (SearXNG)
- #22 Sandboxed code (Pyodide)
- #23 Agent timeline
- #25 Shortcut sheet
- #26 Rating + eval log
- #27 Mermaid/LaTeX
- #28 Voice + TTS
- #29 Background queue
- #30 Chat templates

---

### Migration protocol for Wave 3A

- Single owner for all schema changes (no parallel migrations)
- Migration file in `migrations/` with timestamp prefix
- PGLite parity test written **before** migration lands
- Dry-run script + documented rollback (per #62)
- Deploy to staging with `DATABASE_URL` first, verify, then promote

### Risk flags (stop and report)

| Change | Risk | Mitigation |
| --- | --- | --- |
| New migration | DB downtime, PGLite divergence | Dry-run, rollback script, parity test |
| CSP enforce | Breaks Grok injector / PreviewHostBridge | Report-only first, fix injector path, then enforce |
| Playwright install | CI time, flaky tests | Start with 3 key routes, headless, retries |
| RAG / tools / code exec | Arbitrary execution, prompt injection | Consent + allowlists + timeouts built into "done" |
| Auth-on staging | Never flips prod `VITE_AUTH_ENABLED` | `check:auth` gate, separate Vercel project |

### Gate checklist (every merge)

- [ ] Diff reviewed for scope creep
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] `npm run check:auth`
- [ ] `npm audit` still 0
- [ ] Vercel `READY` + production smoke (/, /chat, /device-adviser, /api/health)
- [ ] 30-minute runtime logs clean
- [ ] TODO checkbox + board updated
