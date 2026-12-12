# App Router — Master TODO

**186 features** across 23 areas. Built on the shipped audit in
[UPGRADE_PLAN.md](UPGRADE_PLAN.md) (Part 1) and the app as it exists today.

- Production: https://app-router-ui.vercel.app
- Repo: https://github.com/motherskitchenblr2/App-Router
- Plan date: 2026-12-13

Nothing below is faked in the UI. A checked box means the feature is shipped,
tested, and visible in production — not scaffolded behind a dead button.

---

## How to use this file

1. Pick a feature by priority (P0 → P1 → P2), not by number.
2. Open one branch per feature: `feat/<id>-<slug>` (e.g. `feat/57-health-endpoint`).
3. Flip `[ ]` → `[x]` only when its **Done when** is true in production.
4. Every feature ships through the same gates:
   `typecheck` · `lint` · `test` · `build` · `npm audit` · `check:auth` ·
   production smoke · 30-minute runtime-log review.
5. If a feature cannot be built honestly yet, leave it unchecked and add a
   `Blocked:` line. Do not add placeholder UI.

### Status legend

| Mark | Meaning |
| --- | --- |
| `[ ]` | Not started |
| `[~]` | In progress / behind a flag |
| `[x]` | Done in production |
| `P0` | Next — correctness, trust, day-one usability |
| `P1` | This quarter — depth and polish |
| `P2` | Later — bigger bets, ecosystem |
| `S` / `M` / `L` | ≤ 1 day / ≤ 1 week / > 1 week |

---

## Non-negotiable constraints

These apply to every feature, including P2:

- **No login, no sign-in gate.** Production is a public prototype; visitors
  enter directly. Auth remains off and opt-in only.
- **One shared prototype workspace** (`dev-user`). No personal or sensitive
  data, no per-user claims, no profile pages.
- **Local-first AI.** Ollama, OpenAI-compatible local servers, and WebGPU are
  the default paths. The paid xAI key stays opt-in and is never called
  automatically.
- **Skip, don't fake.** Document a gap instead of shipping a button that lies.
- **No `.env` file.** Keep the `/workspace/startup.sh` restart contract and the
  dev server on `0.0.0.0:8080`.
- **Keep “App Router”** as the product name and keep the Grok branding injector
  plus `PreviewHostBridge` working.
- **PGLite parity.** Anything DB-backed must degrade to the PGLite fallback
  when `DATABASE_URL` is absent.
- **Personalization is browser-local** while auth is off. Shared-workspace
  features must be safe for every visitor.

---

## Research basis (2026)

- **Ollama API** now serves local and cloud models through the same
  `/api/chat`, with streamed `thinking`, `tool_calls`, structured outputs, and
  OpenAI/Anthropic compatibility. The plan treats local as default and cloud as
  opt-in. <https://docs.ollama.com/api>
- **MCP 2025-11-25** standardises resources, prompts, tools, sampling, roots,
  and elicitation over JSON-RPC — with explicit user consent required for tool
  calls and sampling. Tool features below are designed around that consent
  model. <https://modelcontextprotocol.io/specification/2025-11-25>
- **A2A Protocol (Agent-to-Agent)** emerging for multi-agent orchestration
  across trust boundaries. <https://github.com/google/a2a>
- **WebGPU + Transformers.js + ONNX Runtime Web** keeps embeddings, vision,
  audio, and small models on-device; the RAG and benchmark features assume no
  server round-trip.
- **Local-first / privacy-first UX** is the differentiator: export, offline,
  bring-your-own-endpoint, and visible performance instead of locked-in cloud
  chat.
- **Confidential Computing (TEE/GPU-TEE)** emerging for verifiable local
  inference — track for future "verified local" badge.
- **WebNN (Web Neural Network API)** standardising hardware-accelerated ML in
  browsers — fallback path for WebGPU-unavailable devices.

---

## Phase summary

| Phase | Waves | Features | Focus |
| --- | --- | --- | --- |
| **Phase 1** | Wave 1 | 4 (P0) | Trust foundation: health, env, palette, workspace reset |
| **Phase 2** | Wave 2 | 4 (P0) | Hardening: payload boundary, feature flags, capability hints, metrics |
| **Phase 3** | Waves 3A–3E | 80+ (P0/P1) | Data schema, Craft/A11y, CI/Perf, Trust, Chat UX depth |
| **Phase 4** | Waves 4A–4D | 50+ (P1/P2) | Multi-modal, agents, RAG, platform, ecosystem |
| **Phase 5** | — | 37 (P2) | Big bets: collaboration, MCP, plugins, i18n, canary |

**Wave 3A (Data, sequential):** #3, #1, #2, #5, #6, #7, #10
**Wave 3B (Craft/A11y, parallel):** #88, #71, #75, #72, #73, #83, #76
**Wave 3C (CI/Perf, parallel):** #65, #66, #67, #68, #70, #83 (after install), #134, #136
**Wave 3D (Trust, sequential):** #49, #50, #51, #121, #56, #122, #123, #125
**Wave 3E (Chat UX, parallel):** #11–30, #19, #31–42, #43–48, #101–119, #126–131
**Wave 4A (Multi-modal & Agents):** #148–#165
**Wave 4B (RAG & Knowledge):** #166–#178
**Wave 4C (Platform & Ecosystem):** #179–#186

---

## Progress at a glance

| Priority | Features | Share |
| --- | --- | --- |
| P0 | 33 | 18% |
| P1 | 94 | 51% |
| P2 | 59 | 31% |
| **Total** | **186** | **100%** |

| Area | Features |
| --- | --- |
| A. Workspace & conversation data | 1–10 |
| B. Chat & agent experience | 11–30 |
| C. Model & provider management | 31–42 |
| D. Device Adviser | 43–48 |
| E. Security, privacy & governance | 49–56 |
| F. Reliability & observability | 57–64 |
| G. Performance, PWA & offline | 65–70 |
| H. Accessibility & UX polish | 71–76 |
| I. Collaboration & extensibility | 77–82 |
| J. Design craft & UI system | 83–88 |
| K. Onboarding & in-app help | 89–94 |
| L. Mobile & input | 95–100 |
| M. Content & productivity | 101–106 |
| N. Interoperability & integrations | 107–112 |
| O. AI quality & evaluation | 113–119 |
| P. Ops hardening & scale | 120–125 |
| Q. Community, docs & growth | 126–131 |
| R. Developer experience | 132–136 |
| S. India Web Compliance | 187–201 |
| **T. Multi-modal AI (vision, audio, video)** | **148–156** |
| **U. Agent orchestration & MCP** | **157–165** |
| **V. RAG & knowledge management** | **166–178** |
| **W. Platform & ecosystem** | **179–186** |

Features **1–147** are the original backlog; **148–186** are Wave 4 additions; **187–201** are Compliance fixes
in this global pass.

---

## Non-negotiable constraints

These apply to every feature, including P2:

- **No login, no sign-in gate.** Production is a public prototype; visitors
  enter directly. Auth remains off and opt-in only.
- **One shared prototype workspace** (`dev-user`). No personal or sensitive
  data, no per-user claims, no profile pages.
- **Local-first AI.** Ollama, OpenAI-compatible local servers, and WebGPU are
  the default paths. The paid xAI key stays opt-in and is never called
  automatically.
- **Skip, don't fake.** Document a gap instead of shipping a button that lies.
- **No `.env` file.** Keep the `/workspace/startup.sh` restart contract and the
  dev server on `0.0.0.0:8080`.
- **Keep “App Router”** as the product name and keep the Grok branding injector
  plus `PreviewHostBridge` working.
- **PGLite parity.** Anything DB-backed must degrade to the PGLite fallback
  when `DATABASE_URL` is absent.
- **Personalization is browser-local** while auth is off. Shared-workspace
  features must be safe for every visitor.

---

## A. Workspace & conversation data (10)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 1 | Named workspaces/projects with a per-workspace system prompt | Switching workspace changes both the thread list and the system prompt; choice persists | P0 | M |
| [ ] | 2 | Conversation folders + pin/favourite | Folder CRUD works; pinned threads sort first; state survives reload | P0 | S |
| [ ] | 3 | Full-text search (Postgres `tsvector`, PGLite fallback) | Ranked hits return in under 300 ms over 1,000 messages on both backends | P0 | M |
| [ ] | 4 | Bookmark messages / save snippets | Any message can be bookmarked and reused as a prompt in one click | P1 | S |
| [ ] | 5 | Export a conversation to Markdown or JSON | Export round-trips back through import without data loss | P0 | S |
| [ ] | 6 | Import conversation JSON | Invalid files show a clear error; valid files preview before import and dedupe | P1 | S |
| [ ] | 7 | Read-only share links (signed token + expiry) | Tampered or expired tokens return 403; the link never writes to the workspace | P1 | M |
| [ ] | 8 | Retention policy + one-click “clear prototype workspace” | Confirm dialog required; only workspace data is deleted; the reset is audited | P0 | S |
| [ ] | 9 | Per-workspace quota meter (messages, storage) | Usage is visible and writes are blocked at the cap with a human explanation | P1 | M |
| [ ] | 10 | Audit log for destructive actions (delete/fork/clear) | Each entry records action, actor (`shared` while auth is off), and timestamp | P2 | M |

## B. Chat & agent experience (20)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 11 | Side-by-side model compare on one prompt | The same prompt streams into two panes and both answers persist | P1 | M |
| [ ] | 12 | Prompt library with `{{variables}}` | Save/edit prompts; unresolved variables ask for values before sending | P0 | S |
| [ ] | 13 | Reusable personas / system prompts | A persona is selectable per thread and applied to every turn | P1 | S |
| [ ] | 14 | Branching tree: edit any message and keep both paths | Editing creates a visible sibling branch; both paths remain reachable | P1 | L |
| [ ] | 15 | Regenerate with a different model in place | The model swaps for the retry and the previous answer stays in history | P0 | S |
| [ ] | 16 | Per-turn token + speed meter (TTFT, tok/s) | TTFT, tok/s, and token count render on each assistant turn | P0 | S |
| [ ] | 17 | Context-window usage bar + auto-summarize | The bar reflects the real budget; a summary runs before overflow truncates | P1 | M |
| [ ] | 18 | Image/file attachments for vision models | Images and PDFs validate by type/size and reach the vision provider | P1 | L |
| [ ] | 19 | Local document RAG (Transformers.js embeddings + IndexedDB) | Indexing, retrieval, and cited answers work offline | P1 | L |
| [ ] | 20 | Permissioned tool-calling framework (local tools only) | Tools declare schemas, require consent, and show a step trace | P2 | L |
| [ ] | 21 | Opt-in web search via self-hosted SearXNG | Off by default; enabling it returns cited results and can be disabled instantly | P2 | M |
| [ ] | 22 | Sandboxed code execution (Pyodide/WASM) with consent | Runs in an isolated worker, asks first, and enforces a timeout | P2 | L |
| [ ] | 23 | Agent run timeline / step viewer | Every step, tool, and duration is inspectable after the run | P2 | M |
| [ ] | 24 | Command palette (`Ctrl/⌘+K`) | Opens from anywhere and runs navigation and actions from the keyboard | P0 | S |
| [ ] | 25 | Keyboard shortcut sheet + remappable bindings | A discoverable sheet lists shortcuts; overrides persist locally | P1 | S |
| [ ] | 26 | Response rating + local eval log | Ratings store locally and export as JSON/CSV | P2 | S |
| [ ] | 27 | Mermaid + LaTeX rendering | Diagrams and math render safely, with a code fallback on parse failure | P1 | S |
| [ ] | 28 | Voice input (Web Speech) and read-aloud (TTS) | Mic transcription inserts text; read-aloud stops cleanly on route change | P2 | M |
| [ ] | 29 | Background task queue with resume after reload | Pulls and runs survive navigation/reload and resume from the last step | P2 | L |
| [ ] | 30 | Chat templates (summarize, review, ELI5, extract) | One click inserts an editable prompt, never an auto-send | P1 | S |

## C. Model & provider management (12)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 31 | Catalog browser with license/size/quant filters | Filters combine correctly and the URL reflects the current filter state | P0 | S |
| [ ] | 32 | Pull queue with pause/resume + persisted progress | Multiple pulls queue in order; progress survives reload | P0 | M |
| [ ] | 33 | Disk-space preflight + cleanup suggestions | A too-large pull is warned before download; deletable models are suggested | P0 | S |
| [ ] | 34 | On-device benchmark (tok/s, TTFT) stored locally | A standard prompt produces repeatable numbers and a saved history | P1 | M |
| [ ] | 35 | Ollama discovery for LAN/remote hosts | Add/test/save a host; health is visible before selection | P1 | S |
| [ ] | 36 | Multiple saved OpenAI-compatible endpoint profiles | Profiles CRUD and switch without a page reload | P1 | S |
| [ ] | 37 | WebGPU cache manager (usage + evict) | Shows per-model cache usage and evicts only the chosen model | P1 | M |
| [ ] | 38 | Custom GGUF import from HF URL with checksum | Hash mismatch is rejected before the file is used | P2 | M |
| [ ] | 39 | VRAM-aware quantization recommender v2 | Uses adapter limits and model metadata, not size alone | P1 | M |
| [ ] | 40 | Model update check (Ollama digest) | A stale local model is flagged with the remote digest | P2 | S |
| [ ] | 41 | Per-model default params (temperature/top_p/context) | Defaults save per model and apply to new runs | P1 | S |
| [ ] | 42 | Provider health history (success rate, latency) | A chart shows both metrics per provider over recent runs | P2 | M |

## D. Device Adviser (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 43 | GPU vendor/driver via WebGPU adapter info | Vendor and driver appear in the report, with a graceful fallback | P0 | S |
| [ ] | 44 | VRAM estimate + CPU-offload advice | The estimate is labelled as an estimate and advice is per model | P0 | M |
| [ ] | 45 | Built-in benchmark suite with score | The suite is repeatable and exports a comparable score | P1 | M |
| [ ] | 46 | Export device report (Markdown/JSON) | Both formats download and contain the same specs | P1 | S |
| [ ] | 47 | Thermal/battery-aware recommendation | Advice degrades when the platform exposes battery/thermal limits | P2 | M |
| [ ] | 48 | Saved multi-device profiles | Profiles persist locally and are switchable by name | P2 | M |

## E. Security, privacy & governance (8)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 49 | CSP with nonces, report-only first, then enforce | Violations are monitored with zero breakage before enforcing | P0 | M |
| [ ] | 50 | Postgres-backed rate limiting (survives cold starts) | Limits are enforced across instances and covered by tests | P0 | M |
| [ ] | 51 | Origin/CSRF verification on every mutating server fn (audit + tests) | Prevents cross-site writes | P0 | S |
| [ ] | 52 | Dependency + secret scanning in CI | PRs fail on high/critical advisories or detected secrets | P0 | S |
| [ ] | 53 | SBOM + license inventory artifact | Each release publishes an SBOM and license list | P1 | S |
| [ ] | 54 | Staging environment with auth ON + runbook | Sign-in is exercised end-to-end in staging only, never production | P1 | M |
| [ ] | 55 | Per-workspace isolation test suite | Cross-workspace reads and writes are denied in tests | P1 | M |
| [ ] | 56 | Prompt-injection guardrails for RAG/tools | Untrusted content is flagged and tool use still requires consent | P1 | M |

## F. Reliability & observability (8)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 57 | `/api/health` with DB + provider checks | Returns 200/503 with per-component detail for uptime monitors | P0 | S |
| [ ] | 58 | Structured logs with request IDs | One request ID traces a report across every log line | P0 | S |
| [ ] | 59 | Error boundaries + user-facing error IDs | The user sees an ID that maps to a log entry; no blank screens | P0 | S |
| [ ] | 60 | Reject malformed server-fn payloads with 400 | Bad input returns 400 instead of a `SerovalDeserializationError` | P0 | S |
| [ ] | 61 | Nightly production smoke (GitHub Actions) | A failing route, title, or auth check fails the nightly run | P1 | S |
| [ ] | 62 | Migration dry-run + documented rollback | Both are tested against a copy before the next schema change | P1 | S |
| [ ] | 63 | Postgres backup/restore script | A restore into a clean database passes a data check | P1 | S |
| [ ] | 64 | Canary preview alias + manual promote | The alias stays stable until a human promotes it | P2 | M |

## G. Performance, PWA & offline (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 65 | Service worker for offline shell | The app opens offline and shows an update prompt | P1 | M |
| [ ] | 66 | Bundle budget check in CI | The build fails when the budget is exceeded | P0 | S |
| [ ] | 67 | Virtualized message list | A 1,000-message thread scrolls at ~60 fps | P1 | M |
| [ ] | 68 | Incremental markdown render throttle | Streaming stays responsive with long code blocks | P1 | S |
| [ ] | 69 | Install prompt + app shortcuts | Installed app offers shortcuts that deep-link into routes | P2 | S |
| [ ] | 70 | Offline draft persistence | A half-written prompt survives reload and offline | P1 | S |

## H. Accessibility & UX polish (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 71 | Full keyboard nav + focus-trap audit | Every flow is usable mouse-free and focus never escapes a dialog | P0 | S |
| [ ] | 72 | Screen-reader live region for streaming | Answers are announced at a throttled, non-spammy cadence | P1 | S |
| [ ] | 73 | Reduced-motion + high-contrast modes | Both follow the OS and persist when toggled | P1 | S |
| [ ] | 74 | Font-size and density controls | Settings persist per browser | P1 | S |
| [ ] | 75 | Empty/error/skeleton state pass | Every route has all three states, with no dead ends | P1 | S |
| [ ] | 76 | i18n scaffolding (English + one locale) | Shell strings come from catalogs; no hardcoded copy in the frame | P2 | M |

## I. Collaboration & extensibility (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 77 | P2P shared session demo (existing `multiplayer/` lib) | Two peers join and exchange a session locally | P2 | L |
| [ ] | 78 | Presence + shared prompt editing | Presence and cursors are visible; edits converge | P2 | L |
| [ ] | 79 | Plugin API for providers | A third-party provider loads without forking the app | P2 | L |
| [ ] | 80 | Scoped read-only API tokens | Tokens are scoped, revocable, and cannot write | P2 | M |
| [ ] | 81 | CLI companion (`app-router chat`) | Streams through the configured provider from a terminal | P2 | M |
| [ ] | 82 | MCP client/server for local tools and conversations | A local MCP server connects; conversations are exposed read-only | P2 | L |

## J. Design craft & UI system (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 83 | Visual regression + screenshot diffs | CI diffs key routes; intentional changes update checked-in baselines | P0 | M |
| [ ] | 84 | Layout density presets (compact/cozy) | Spacing changes only, persists, and never hides controls | P1 | S |
| [ ] | 85 | Theme editor (accent/radius/font) + token export | Edits preview live and export/import as JSON tokens | P1 | M |
| [ ] | 86 | Route transition system | Navigation animates; reduced-motion disables it cleanly | P1 | M |
| [ ] | 87 | State illustration set (empty/error/offline) + skeletons | All three states share one visual language across routes | P1 | S |
| [ ] | 88 | Responsive pass: tablet, ultrawide, safe areas, split view | Usable from 360 px to ultrawide; notches and split view are honoured | P0 | M |

## K. Onboarding & in-app help (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 89 | First-run guided tour | ≤ 5 dismissible steps; it never returns unless reset | P1 | S |
| [ ] | 90 | Local demo conversation + sample prompts | Seeded client-side only, labelled as a demo, and clearable | P1 | S |
| [ ] | 91 | Capability hints for model-required actions | Disabled actions explain the prerequisite and link to model setup | P0 | S |
| [ ] | 92 | Help drawer + docs deep links | Help is searchable and every link resolves | P1 | S |
| [ ] | 93 | “Why is it slow?” hardware explainer | Explains the real cause from device/model metadata, not guesses | P1 | S |
| [ ] | 94 | What's-new / changelog panel | Shows the latest release notes; seen-state stays local | P2 | S |

## L. Mobile & input (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 95 | Mobile composer ergonomics + keyboard/safe-area | The keyboard never covers the send button; safe areas are respected | P0 | M |
| [ ] | 96 | Swipe actions + long-press menu on threads | Pin/delete/fork work with an undo path | P1 | S |
| [ ] | 97 | Touch target + gesture audit | Targets are ≥ 44 px and gestures do not conflict with scrolling | P0 | S |
| [ ] | 98 | Scroll position restore per thread | Returning to a tab restores the last read position | P1 | S |
| [ ] | 99 | Web Share target + share-to-app (PWA) | Installed app appears in the share sheet and imports text/URLs | P1 | M |
| [ ] | 100 | File open handler (.md/.json/.txt) | Opening a supported file starts the import/attach flow | P2 | S |

## M. Content & productivity (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 101 | Print/PDF stylesheet for threads | Prints without chrome and with sane page breaks | P1 | S |
| [ ] | 102 | Markdown table → CSV copy | Copies valid CSV from any rendered table | P1 | S |
| [ ] | 103 | Code block toolbar | Copy/download/wrap/line numbers with no layout shift | P1 | S |
| [ ] | 104 | Footnote + citation rendering | Notes link correctly and degrade to plain text | P1 | S |
| [ ] | 105 | Regeneration diff view | Old and new answers compare inline; the user chooses what to keep | P2 | M |
| [ ] | 106 | Thread outline + jump-to-message | User turns and headings jump to the right scroll position | P2 | S |

## N. Interoperability & integrations (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 107 | Import from ChatGPT/Claude export JSON | Roles map correctly; unsupported items are reported, not dropped silently | P1 | M |
| [ ] | 108 | Compressed share link (URL fragment, no server) | The thread decodes without storage; oversized threads show a clear limit | P1 | M |
| [ ] | 109 | OpenAI-compatible proxy endpoint (token-gated) | `/v1/chat/completions` streams locally and rejects missing tokens | P2 | M |
| [ ] | 110 | Webhook on background job completion | Signed POST with retries; the URL is opt-in and redacted in logs | P2 | M |
| [ ] | 111 | OpenAPI schema + typed client SDK | The schema generates from server fns and the SDK compiles | P2 | M |
| [ ] | 112 | Embeddable read-only chat widget | An iframe snippet renders a curated share safely | P2 | M |

## O. AI quality & evaluation (7)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 113 | Golden-prompt eval suite for local models | Fixed prompts score every model and the report diffs across runs | P1 | M |
| [ ] | 114 | Model leaderboard by task type | Rankings come from eval data, with sample size shown | P1 | M |
| [ ] | 115 | Structured JSON output mode (schema) | Responses validate against the schema before render; failures are retried once | P0 | M |
| [ ] | 116 | Reproducible runs (seed + temperature 0) | Seed and settings are stored; reruns match where the provider supports it | P1 | S |
| [ ] | 117 | Tokenizer-accurate counters per model | Counts match the model tokenizer within 1% | P1 | M |
| [ ] | 118 | Answer length presets (brief/standard/detailed) | The preset changes output predictably and persists per thread | P2 | S |
| [ ] | 119 | Self-critique / rubric pass (opt-in) | A second pass critiques and revises; the user can reject it | P2 | M |

## P. Ops hardening & scale (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 120 | Feature flags + kill switches | Flags work per environment; disabling removes both UI and API path | P0 | M |
| [ ] | 121 | Provider circuit breaker + fallback chain | A failing provider opens the circuit and the chain falls back cleanly | P0 | M |
| [ ] | 122 | Concurrency/backpressure for pulls and streams | Caps hold under load and queued work shows a waiting state | P1 | M |
| [ ] | 123 | DB index + query-plan review | Slow queries have supporting indexes; plans are recorded | P1 | M |
| [ ] | 124 | Load test script + performance baseline | Script reproduces the documented p95 at target concurrency | P2 | M |
| [ ] | 125 | Log redaction + retention purge job | Secrets/PII are masked and old logs/data are purged on schedule | P1 | M |

## Q. Community, docs & growth (6)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 126 | Public roadmap generated from this TODO | The page reflects checked items and updates on deploy | P2 | S |
| [ ] | 127 | Feedback widget → prefilled GitHub issue | No PII, rate-limited, and the issue body is editable | P1 | S |
| [ ] | 128 | Curated demo gallery (read-only) | Only curated, non-personal threads appear | P2 | M |
| [ ] | 129 | Thread → OG share card | A thread URL produces a valid social preview image | P2 | M |
| [ ] | 130 | Guides/docs section | Covers the top tasks and is searchable | P2 | M |
| [ ] | 131 | Contributor guide + issue/PR templates | A newcomer can run, test, and submit without asking | P1 | S |

## R. Developer experience (5)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [x] | 132 | Typed env schema validated at boot | A missing/invalid var fails fast with a readable message | P0 | S |
| [x] | 133 | Demo seed script | One command seeds deterministic demo data | P1 | S |
| [x] | 134 | Migration generator + drift check | Schema drift fails CI before deployment | P1 | S |
| [x] | 135 | API contract tests for server fns | Every server fn has valid and invalid input tests | P1 | M |
| [x] | 136 | Pre-commit hooks + release notes automation | Hooks run format/lint/typecheck; release notes generate per deploy | P1 | S |

## S. India Web Compliance (DPDP 2023 + IT Act + Consumer Protection)

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [x] | 187 | Privacy Policy page (`/privacy`) | DPDP §8 notice live; linked in footer & login | P0 | S |
| [x] | 188 | Terms of Service page (`/terms`) | Clickwrap on first visit; governing law India; grievance officer named | P0 | S |
| [x] | 189 | Grievance Officer page (`/grievance`) | Contact form + 24h/15d SLA published; officer India-resident | P0 | S |
| [x] | 190 | Cookie / Consent banner | Granular toggles per purpose (analytics, cloud, device scan); withdrawable | P0 | M |
| [ ] | 191 | Retention policy + user-controlled TTL | Published in Privacy Policy; per-conversation expiry UI | P1 | M |
| [ ] | 192 | Export / Import for Access + Portability | #5/#6 implemented; one-click JSON/MD download | P1 | M |
| [ ] | 193 | Selective erasure + verification | Per-conversation delete with confirmation; audit log | P1 | S |
| [ ] | 194 | Age gate + parental consent (if <18) | Age check on first visit; verifiable parental consent flow | P1 | M |
| [ ] | 195 | Cross-border transfer addendum | Neon region, xAI SCCs documented in Privacy Policy | P1 | S |
| [ ] | 196 | Breach notification runbook | 72h DPB + user notification tested | P1 | M |
| [ ] | 197 | Accessibility statement (WCAG 2.1 AA) | Published at `/accessibility`; audited | P1 | S |
| [x] | 198 | Fix login copy ("Sign in to sync" when auth off) | Copy guarded by `authEnabled` or removed | P0 | S |
| [x] | 199 | Cloud provider cost warning | Visible notice before xAI call: "paid key, leaves device" | P0 | S |
| [x] | 200 | Legal links in settings/footer | Settings dialog + footer link to `/privacy`, `/terms`, `/grievance` | P0 | S |
| [ ] | 201 | CI gate: `npm run check:legal` | Fails if required legal routes missing or links broken | P1 | S |


## T. Multi-modal AI (vision, audio, video) — **Wave 4A**

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 148 | Vision model support (image input) | Upload/image paste → vision model → streaming response; works with Ollama (llava, moondream), WebGPU (Moondream, LLaVA), and xAI | P0 | M |
| [ ] | 149 | Audio input (speech-to-text) | Mic button → Web Speech API / Whisper.cpp (local) / Whisper (Transformers.js) → inserts transcript; continuous dictation mode | P1 | M |
| [ ] | 150 | Audio output (text-to-speech) | Read-aloud button per message; Web Speech API + Piper (local) + Kokoro (Transformers.js); voice selection, speed control | P1 | M |
| [ ] | 151 | Video frame extraction + analysis | Upload video → extract keyframes (FFmpeg.wasm) → vision model per frame → timeline summary; local-only | P2 | L |
| [ ] | 152 | Image generation (diffusion) | Local diffusion via WebGPU (SDXL Turbo, FLUX.1-schnell via ONNX) or Ollama (if supported); prompt library integration | P2 | L |
| [ ] | 153 | Multi-modal chat history | Messages store `attachments: {type, url, mime, preview}[]`; render inline with download; works in export/import | P1 | M |
| [ ] | 154 | OCR + document understanding | PDF/image → Tesseract.js (local) or marker (Transformers.js) → extracted text injected as context; cite sources | P1 | M |
| [ ] | 155 | Real-time screen share analysis | `getDisplayMedia` → stream frames to vision model → live commentary; opt-in, local-only | P2 | L |
| [ ] | 156 | Multi-modal model router | Auto-selects vision/audio/text model based on attached content; user can override; shows active modality badge | P1 | M |

---

## U. Agent orchestration & MCP — **Wave 4A**

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 157 | MCP server (stdio + SSE) | Exposes `conversations`, `messages`, `models`, `device` as resources; `send_message`, `search`, `export` as tools; consent per tool | P1 | M |
| [ ] | 158 | MCP client (connect to external servers) | Adds external MCP servers via config; lists their tools/resources; invokes with user consent; shows step trace | P1 | M |
| [ ] | 159 | A2A (Agent-to-Agent) protocol support | Registers as A2A agent; discovers peers; delegates tasks; receives callbacks; local-first, no central registry | P2 | L |
| [ ] | 160 | Local agent loop (plan → act → observe) | User defines goal; agent iterates with tool calls (search, code, file ops); shows plan, asks for confirmation at each step | P1 | L |
| [ ] | 161 | Agent templates (research, coding, analysis) | One-click agents: "Deep research", "Code reviewer", "Data analyst"; each pre-configures tools, prompts, and limits | P1 | M |
| [ ] | 162 | Tool registry with schemas + allowlists | Tools declare JSON Schema; user allowlists per tool; rate limits; audit log; sandboxed execution (Pyodide/WASM) | P1 | M |
| [ ] | 163 | Structured output enforcement | Agent tools return typed results (Zod); validation failures retry once; schema shown in UI for transparency | P1 | M |
| [ ] | 164 | Agent memory (episodic + semantic) | Conversation summary stored; vector index for long-term recall; user can view/edit/forget memories | P2 | L |
| [ ] | 165 | Multi-agent orchestration | Supervisor agent delegates to specialist agents (researcher, coder, critic); shows delegation tree; user approves final output | P2 | L |

---

## V. RAG & knowledge management — **Wave 4B**

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 166 | Local vector index (IndexedDB + HNSW) | Transformers.js embeddings (BGE-small, E5-small); incremental upsert; cosine similarity; persists across reloads | P1 | M |
| [ ] | 167 | Document ingestion pipeline | Drag-drop PDF/MD/TXT/HTML → chunk (semantic) → embed → index; progress UI; cancel/resume; deduplication | P1 | M |
| [ ] | 168 | Hybrid search (keyword + vector) | BM25 (via MiniSearch) + vector; reciprocal rank fusion; filters by source/date/type; shows score breakdown | P1 | M |
| [ ] | 169 | Cited answers (grounded generation) | Retrieval → top-k chunks → prompt with citations → response with `[1]` links to source chunks; user verifies | P1 | M |
| [ ] | 170 | Knowledge graph extraction | Entities/relations from docs → local graph (Graphology) → graph RAG for multi-hop questions; visual explorer | P2 | L |
| [ ] | 171 | Personal knowledge base (shared workspace) | All uploaded docs indexed; search across conversations + docs; "Ask my docs" mode; export/import KB | P1 | M |
| [ ] | 172 | Incremental sync (watch + re-index) | File System Access API watches folder; auto-reindex on change; conflict resolution; manual trigger | P2 | M |
| [ ] | 173 | RAG eval harness | Golden Q&A set → precision@k, recall, faithfulness (LLM-as-judge); regression dashboard; CI gate | P1 | M |
| [ ] | 174 | Context window management for RAG | Auto-summarize long histories; sliding window; priority scoring (recency, relevance, pinned); token budget UI | P1 | M |
| [ ] | 175 | Multi-lingual RAG | Embeddings support 100+ langs (multilingual-e5); query in any language; cross-lingual retrieval; UI language selector | P2 | M |
| [ ] | 176 | RAG for code (repository indexing) | Clone/index local git repo → symbol-aware chunks → code Q&A; supports TS/JS/Python/Rust/Go | P2 | L |
| [ ] | 177 | Offline-first RAG (no network) | All embeddings, search, generation local; works in airplane mode; Service Worker caches models | P1 | M |
| [ ] | 178 | RAG privacy controls | Per-doc visibility (shared/private); auto-redact PII before indexing; deletion propagates to index | P1 | M |

---

## W. Platform & ecosystem — **Wave 4C**

| Done | # | Feature | Done when | P | Effort |
| --- | --- | --- | --- | --- | --- |
| [ ] | 179 | Plugin system (Vite + dynamic import) | Third-party plugins register UI components, providers, tools, themes; sandboxed; signed; user installs from manifest URL | P2 | L |
| [ ] | 180 | Theme marketplace | Community themes (JSON tokens + CSS); preview/install; rating; curated list; fallback to built-in | P2 | M |
| [ ] | 181 | Prompt marketplace | Community prompts with variables; categories; ratings; fork/remix; import to library; license tags | P2 | M |
| [ ] | 182 | Model card standard + registry | Standard JSON schema (model card); local registry indexes installed models; remote registry (GitHub Pages) for discovery | P1 | M |
| [ ] | 183 | Benchmark sharing + leaderboards | Users opt-in to share anon benchmarks (tok/s, TTFT, VRAM); global leaderboard per model; hardware tags | P2 | M |
| [ ] | 184 | WebNN fallback path | Detects WebNN; uses for Transformers.js when WebGPU unavailable; benchmarks both; auto-selects best | P1 | M |
| [ ] | 185 | Confidential computing badge (TEE) | Detects GPU-TEE (NVIDIA H100 CC, AMD SEV-SNP); shows "Verified Local" badge; remote attestation doc | P2 | L |
| [ ] | 186 | Self-update + version channel | Checks GitHub Releases; shows changelog; one-click update (Service Worker); rollback; channel (stable/beta/nightly) | P2 | M |

---

## Rollout

| Phase | Scope | Features | Exit gate |
| --- | --- | --- | --- |
| 1 — Trust & core loop | Every P0 | 33 | All gates green; production smoke + 1 h logs clean |
| 2 — Depth & polish | Every P1 | 94 | Same gates, plus new-feature acceptance checks |
| 3 — Data & Chat depth | Waves 3A–3E | 80+ | Schema migrations + parallel UI waves |
| 4 — Multi-modal, Agents, RAG | Waves 4A–4C | 39 | Parallel where independent; sequential for MCP/A2A |
| 5 — Platform & big bets | P2 remaining | 59 | Same gates, plus written risk note per feature |

Estimates: Phase 1 ≈ 4 weeks, Phase 2 ≈ 10 weeks, Phase 3 ≈ 12 weeks,
Phase 4 ≈ 16 weeks, Phase 5 unbounded and re-ranked after each phase.
Re-rank whenever a P0 lands, because the app changes shape as trust features ship.

### Suggested next ten (momentum order, post-Wave 2)

1. **#3** full-text search (history becomes usable — needs migration)
2. **#8** clear prototype workspace (the shared space needs a reset)
3. **#148** vision model support (unlocks multi-modal; high user value)
4. **#157** MCP server (enables agent ecosystem; foundation for #160+)
5. **#166** local vector index (foundation for RAG wave)
6. **#115** structured JSON output mode (enables reliable agent tooling)
7. **#179** plugin system (unlocks community extensibility)
8. **#83** visual regression (protects UI while features land)
9. **#184** WebNN fallback (broadens device support)
10. **#137** retention policy + TTL (compliance + UX)

---

## Notable risks

- **CSP (#49)** can break the Grok branding injector and `PreviewHostBridge`
  if inline scripts are blocked. Ship report-only, fix the injector path,
  then enforce.
- **MCP/tools (#20, #82, #157–165)** are arbitrary execution. Consent,
  allowlists, and timeouts are part of "done", not follow-ups.
- **Shared workspace** means no personalization can be server-side. Keep
  settings in `localStorage` and label shared data as shared.
- **PGLite parity** is a real second backend. Any query added for Postgres
  needs a PGLite test (see `scripts/replace-messages.test.mjs`).
- **Cloud models** can appear through Ollama's hosted API. Keep cloud opt-in
  and never send workspace data by default.
- **Auth-on staging (#54, #80)** must never flip production's
  `VITE_AUTH_ENABLED`. `npm run check:auth` stays a required gate.
- **Multi-modal models** vary wildly in capabilities (vision vs audio vs video).
  The model router (#156) must degrade gracefully and never promise what a
  model cannot do.
- **Agent loops (#160, #165)** can run away (infinite loops, token burn).
  Hard limits: max steps, max tokens, max wall time, user confirmation gates.
- **RAG index size** grows unbounded. Quota (#9), eviction, and compression
  must ship with the index (#166).
- **Plugin system (#179)** is a supply-chain risk. Signing, sandboxing, and
  user consent are non-negotiable; no auto-install.
- **Confidential computing (#185)** depends on hardware availability.
  Treat as progressive enhancement; never gate core features on it.
- **Self-update (#186)** on Vercel means new deployment. Use Vercel's
  `vercel promote` or GitHub Actions; never self-replace running code.
