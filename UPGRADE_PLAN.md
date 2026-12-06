# App Router — Upgrade Plan

Audit date: 2026-12-06 · Production: https://app-router-ui.vercel.app ·
Repo: https://github.com/motherskitchenblr2/App-Router

This document is split into two parts:

1. **What this audit fixed and shipped** (implemented, verified in production).
2. **The upgrade plan** — 82 new features grouped by area, with priority and
   effort. Nothing in part 2 is faked in the UI today; where a feature is
   already present it is marked ✅ and excluded from the count.

---

## Part 1 — Audit result (shipped)

### Gates

| Gate | Result |
| --- | --- |
| `npm run typecheck` | ✅ clean |
| `npm run lint` | ✅ 0 errors, 0 warnings |
| `npm test` | ✅ 196/196 script tests + 55/55 app tests |
| `npm run build` | ✅ production build + PGLite assets + migration step |
| `npm run check:auth` | ✅ “dev and build agree: sign-in off” (with dev server up) |
| `npm audit` | ✅ **0 vulnerabilities** |
| Production smoke | ✅ `/`, `/login`, `/chat`, `/device-adviser` all 200; title `App Router`; no sign-in UI |
| Runtime logs | ✅ no SSL warning, no new error group on the current deployment |

### Fixes

| Area | Fix | Commit |
| --- | --- | --- |
| Security | xAI cloud bridge now requires `authMiddleware` (same-site + verified user), 20 calls/10 min per user, role/length validation, clamped `max_tokens` | `1c24f65` |
| Security | `better-auth` 1.6.30 → 1.7.29: OAuth-state magic-link account takeover (critical), OAuth-proxy takeover, device-login consent, Postgres rate-limit race | `d69f4f8` |
| Security | `npm audit fix`: vite, zod, sharp, cross-spawn, brace-expansion, minimatch, source-map-js, typescript-eslint | `d69f4f8` |
| Data | Message replacement is one atomic `DELETE … INSERT` statement | `1c24f65` |
| Data | `sslmode=prefer/require/verify-ca` normalized to `verify-full` in app, auth and deploy migrator — removes the production SECURITY WARNING | `b2d34be`, `e68758b` |
| Branding | “App Router” title/wordmark everywhere; old-name references removed | `1c24f65` |
| Auth | Auth-off shared `dev-user` workspace documented and consistent; opt-in auth schema removed from the globbed migrations dir | `1c24f65` |
| Docs | Config/QA tables now describe the real auth-off production, not an auth-ON build | `3d98f9d` |
| Tests | OG-card placeholder isolation, symlink-aware guards, migration expectations, gitignored-doc skips | `1c24f65` |

### Known limitations

- One runtime error group remains from a deliberately malformed server-function
  probe (`SerovalDeserializationError`) on an older deployment; it is not
  reachable from the UI. Planned fix: reject unparseable payloads with 400.
- Production DB persistence is assumed from the platform contract
  (`DATABASE_URL` is injected, not readable through the public API).
- The shared prototype workspace is public by design — no personal data.
- Auth-on round-trip is wired but not exercised end-to-end in production (it is
  off), so it is a staging task, not a shipped claim.

### Already shipped (baseline, not counted below)

Streaming chat with stop/regenerate/copy · reasoning “Thought” chip · GFM
markdown · slash commands · thinking levels · model router · autonomy modes ·
persistent conversations · fork/incognito · titlebar tabs · device scan and
GGUF recommendations · real `ollama pull` with progress · Ollama /
OpenAI-compatible / WebGPU / opt-in xAI providers · theme tokens · mobile
drawer · PWA head injection.

---

## Part 2 — Upgrade plan (82 features)

Legend: **P0** = next, **P1** = quarter, **P2** = later. Effort: **S** ≤ 1 day,
**M** ≤ 1 week, **L** > 1 week.

### A. Workspace & conversation data (10)

| # | Feature | Why | P | Effort |
| --- | --- | --- | --- | --- |
| 1 | Named workspaces/projects with per-workspace system prompt | Groups related threads, gives context without repeating | P0 | M |
| 2 | Conversation folders + pin/favourite | History stays usable past ~50 threads | P0 | S |
| 3 | Full-text search (Postgres `tsvector`, PGLite fallback) | Find an old answer fast | P0 | M |
| 4 | Bookmark messages / save snippets | Reuse good answers as prompts | P1 | S |
| 5 | Export a conversation to Markdown or JSON | Portable, no lock-in | P0 | S |
| 6 | Import conversation JSON | Restore an export, seed demos | P1 | S |
| 7 | Read-only share links (signed token + expiry) | Share an answer without exposing the workspace | P1 | M |
| 8 | Retention policy + one-click “clear prototype workspace” | Public shared workspace needs a reset switch | P0 | S |
| 9 | Per-workspace quota meter (messages, storage) | Prevents silent DB growth | P1 | M |
| 10 | Audit log for destructive actions (delete/fork/clear) | Recover from mistakes in a shared space | P2 | M |

### B. Chat & agent experience (12)

| # | Feature | Why | P | Effort |
| --- | --- | --- | --- | --- |
| 11 | Side-by-side model compare on one prompt | Pick the best local model with evidence | P1 | M |
| 12 | Prompt library with `{{variables}}` | Stop retyping good prompts | P0 | S |
| 13 | Reusable personas / system prompts | Consistent tone per task | P1 | S |
| 14 | Branching tree: edit any message and keep both paths | Explore alternatives without losing the thread | P1 | L |
| 15 | Regenerate with a different model in place | Fast fallback when one model fails | P0 | S |
| 16 | Per-turn token + speed meter (TTFT, tok/s) | Makes local performance visible | P0 | S |
| 17 | Context-window usage bar + auto-summarize | Long threads stop silently truncating | P1 | M |
| 18 | Image/file attachments for vision models | Screenshots and documents are common inputs | P1 | L |
| 19 | Local document RAG (Transformers.js embeddings + IndexedDB) | Ask questions about your files, offline | P1 | L |
| 20 | Permissioned tool-calling framework (local tools only) | Agentic actions without a cloud dependency | P2 | L |
| 21 | Opt-in web search via self-hosted SearXNG | Fresh answers when local knowledge is stale | P2 | M |
| 22 | Sandboxed code execution (Pyodide/WASM) with consent | Run generated code safely, no server | P2 | L |
| 23 | Agent run timeline / step viewer | Debug multi-step answers | P2 | M |
| 24 | Command palette (`Ctrl/⌘+K`) | Fast navigation and actions | P0 | S |
| 25 | Keyboard shortcut sheet + remappable bindings | Power-user speed, accessibility | P1 | S |
| 26 | Response rating + local eval log | Track which model/prompt actually works | P2 | S |
| 27 | Mermaid + LaTeX rendering | Diagrams and math in answers | P1 | S |
| 28 | Voice input (Web Speech) and read-aloud (TTS) | Hands-free use, accessibility win | P2 | M |
| 29 | Background task queue with resume after reload | Long pulls/runs survive navigation | P2 | L |
| 30 | Chat templates (summarize, review, ELI5, extract) | One-click useful prompts | P1 | S |

### C. Model & provider management (11)

| # | Feature | Why | P | Effort |
| --- | --- | --- | --- | --- |
| 31 | Catalog browser with license/size/quant filters | Choose legally and by hardware | P0 | S |
| 32 | Pull queue with pause/resume + persisted progress | Multiple models without babysitting | P0 | M |
| 33 | Disk-space preflight + cleanup suggestions | Avoid failed pulls | P0 | S |
| 34 | On-device benchmark (tok/s, TTFT) stored locally | Real numbers, not spec sheets | P1 | M |
| 35 | Ollama discovery for LAN/remote hosts | Use a stronger machine on the network | P1 | S |
| 36 | Multiple saved OpenAI-compatible endpoint profiles | Switch LM Studio/llama.cpp/vLLM quickly | P1 | S |
| 37 | WebGPU cache manager (usage + evict) | Browser storage silently fills up | P1 | M |
| 38 | Custom GGUF import from HF URL with checksum | Use any model, verify integrity | P2 | M |
| 39 | VRAM-aware quantization recommender v2 | Better fit than size-only heuristics | P1 | M |
| 40 | Model update check (Ollama digest) | Know when a pull is stale | P2 | S |
| 41 | Per-model default params (temperature/top_p/context) | Sensible defaults per family | P1 | S |
| 42 | Provider health history (success rate, latency) | Diagnose “it worked yesterday” | P2 | M |

### D. Device Adviser (6)

| # | Feature | Why | P | Effort |
| --- | --- | --- | --- | --- |
| 43 | GPU vendor/driver via WebGPU adapter info | Sharper recommendations | P0 | S |
| 44 | VRAM estimate + CPU-offload advice | Biggest predictor of usable speed | P0 | M |
| 45 | Built-in benchmark suite with score | Compare device vs models | P1 | M |
| 46 | Export device report (Markdown/JSON) | Share specs when asking for help | P1 | S |
| 47 | Thermal/battery-aware recommendation | Laptop-safe defaults | P2 | M |
| 48 | Saved multi-device profiles | Same account, several machines | P2 | M |

### E. Security, privacy & governance (8)

| # | Feature | Why | P | Effort |
| --- | --- | --- | --- | --- |
| 49 | CSP with nonces, report-only first, then enforce | Blocks injected script execution | P0 | M |
| 50 | Postgres-backed rate limiting (survives cold starts) | In-memory caps reset per lambda | P0 | M |
| 51 | Origin/CSRF verification on every mutating server fn (audit + tests) | Prevents cross-site writes | P0 | S |
| 52 | Dependency + secret scanning in CI | Stops the next critical at PR time | P0 | S |
| 53 | SBOM + license inventory artifact | Compliance and supply-chain clarity | P1 | S |
| 54 | Staging environment with auth ON + runbook | Exercise sign-in without risking prod | P1 | M |
| 55 | Per-workspace isolation test suite | Proves tenant scoping before auth returns | P1 | M |
| 56 | Prompt-injection guardrails for RAG/tools | Untrusted docs can carry instructions | P1 | M |

### F. Reliability & observability (8)

| # | Feature | Why | P | Effort |
| --- | --- | --- | --- | --- |
| 57 | `/api/health` with DB + provider checks | One URL for uptime monitors | P0 | S |
| 58 | Structured logs with request IDs | Correlate a user report to a line | P0 | S |
| 59 | Error boundaries + user-facing error IDs | Reportable failures, not blank screens | P0 | S |
| 60 | Reject malformed server-fn payloads with 400 | Removes the last runtime error group | P0 | S |
| 61 | Nightly production smoke (GitHub Actions) | Catch regressions without a human | P1 | S |
| 62 | Migration dry-run + documented rollback | Safer schema changes | P1 | S |
| 63 | Postgres backup/restore script | Recover from a bad migration | P1 | S |
| 64 | Canary preview alias + manual promote | Ship risky changes gradually | P2 | M |

### G. Performance, PWA & offline (6)

| # | Feature | Why | P | Effort |
| --- | --- | --- | --- | --- |
| 65 | Service worker for offline shell | App opens without network | P1 | M |
| 66 | Bundle budget check in CI | Prevents slow regressions | P0 | S |
| 67 | Virtualized message list | Long threads stay smooth | P1 | M |
| 68 | Incremental markdown render throttle | Less main-thread churn while streaming | P1 | S |
| 69 | Install prompt + app shortcuts | Real PWA behaviour | P2 | S |
| 70 | Offline draft persistence | Don’t lose a half-written prompt | P1 | S |

### H. Accessibility & UX polish (6)

| # | Feature | Why | P | Effort |
| --- | --- | --- | --- | --- |
| 71 | Full keyboard nav + focus-trap audit | Usable without a mouse | P0 | S |
| 72 | Screen-reader live region for streaming | Answers are announced, not silent | P1 | S |
| 73 | Reduced-motion + high-contrast modes | Respect OS settings | P1 | S |
| 74 | Font-size and density controls | Long-session comfort | P1 | S |
| 75 | Empty/error/skeleton state pass | Fewer dead ends | P1 | S |
| 76 | i18n scaffolding (English + one locale) | Ready for non-English users | P2 | M |

### I. Collaboration & extensibility (6)

| # | Feature | Why | P | Effort |
| --- | --- | --- | --- | --- |
| 77 | P2P shared session demo (existing `multiplayer/` lib) | Show local-first collaboration | P2 | L |
| 78 | Presence + shared prompt editing | Pair on a prompt | P2 | L |
| 79 | Plugin API for providers | Community adds backends without forks | P2 | L |
| 80 | Scoped read-only API tokens | Integrate without sharing the workspace | P2 | M |
| 81 | CLI companion (`app-router chat`) | Scripted use, same providers | P2 | M |
| 82 | MCP client/server for local tools and conversations | Fits agent workflows | P2 | L |

---

## Suggested sequence

**Phase 1 (P0, ~2 weeks):** search, export, prompt library, retention/reset,
catalog filters, pull queue, disk preflight, CSP, persistent rate limits, CI
scanning, health endpoint, structured logs, error boundaries, malformed-payload
400, bundle budget, keyboard nav.

**Phase 2 (P1, ~6 weeks):** folders/workspaces, share links, branching,
context meter, attachments, RAG, command palette, benchmarks, GPU/VRAM adviser,
staging auth runbook, isolation tests, offline shell, a11y pass.

**Phase 3 (P2):** tools/code sandbox, side-by-side compare, collaboration,
plugin API, MCP, i18n, canary deploys.

Each phase ends with the same gates used in this audit: typecheck, lint, tests,
build, `npm audit`, production smoke, and 30-minute runtime-log review.
