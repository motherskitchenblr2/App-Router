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

### Wave 3 queue (after Wave 2 merges)

| # | Task | Wait because |
| --- | --- | --- |
| 3 | Full-text search | Needs schema decision (Postgres + PGLite parity) |
| 88 | Responsive pass | Broad UI; lands after #24/#91 settle the shell |
| 83 | Visual regression | No Playwright browser in sandbox; install + CI design first |
| 56 | Prompt-injection guardrails | RAG/tools not built yet |
| 121 | Provider circuit breaker | Needs #16 metrics first |

### Explicitly deferred with reasons

| # | Task | Wait because |
| --- | --- | --- |
| 60 | Malformed payload → 400 | Needs a global server-fn boundary; audit after #57/#132 land |
| 91 | Capability hints | Shares composer/model-picker surface with #24; next wave |
| 3 | Full-text search | Needs a schema decision (Postgres + PGLite parity) |
| 16 | Token + speed meter | Needs provider usage plumbing + message shape; one owner |
| 83 | Visual regression | No Playwright browser in the sandbox; install + CI design first |
| 120 | Feature flags | Depends on #132 env schema |
| 88 | Responsive pass | Broad UI; lands after #91/#24 settle the shell |

## Wave 2 — **COMPLETE** (deploy `dpl_...`)

| # | Task | Squad | Agent | Worktree | Owned files | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 60 | Malformed payload → 400 | Foundation | shield | `/tmp/opencode/w2-payload` | `src/start.ts` (new), `src/lib/server/middleware.ts` (new), `scripts/payload-boundary.test.ts` (new) | **done** (deploy `dpl_...`) |
| 120 | Feature flags + kill switches | Foundation | toggle | `/tmp/opencode/w2-flags` | `src/lib/feature-flags.ts`, `src/lib/env.server.ts`, `src/components/shell/feature-gate.tsx`, `scripts/feature-flags.test.ts` | **done** (deploy `dpl_...`) |
| 91 | Capability hints for blocked actions | Chat UX | clarity | `/tmp/opencode/w2-hints` | `src/components/chat/composer.tsx`, `src/components/chat/model-picker.tsx`, `src/components/ui/setup-hint.tsx` | **done** (deploy `dpl_...`) |
| 16 | Per-turn token + speed meter | Chat UX | metronome | `/tmp/opencode/w2-meter` | `src/lib/chat-store.ts`, `src/components/chat/message-item.tsx`, `src/lib/ai/providers/ollama.ts`, `src/lib/ai/types.ts`, `src/lib/ai/providers/*.ts` | **done** (deploy `dpl_...`) |

## Merge order

1. #132 (env) — foundational, no UI ✅
2. #57 (health) — new route, validates env in use ✅
3. #24 (palette) — shell ✅
4. #8 (reset) — data + settings ✅

All merged, deployed, smoke-tested, logs clean. TODO checkboxes flipped.

## Gate checklist per merge

- [ ] Diff reviewed for scope creep
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] `npm run check:auth`
- [ ] `npm audit` still 0
- [ ] Vercel `READY` + production smoke
- [ ] 30-minute runtime logs clean
- [ ] TODO checkbox + this board updated
