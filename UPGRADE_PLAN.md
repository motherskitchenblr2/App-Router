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

## Part 2 — Upgrade plan (moved)

The feature backlog now lives in [TODO.md](TODO.md) as **136 features** across
18 areas, each with a “done when” check, priority, and effort. Part 1 of this
file remains the audit record. The original 82 features are all present in
TODO.md with unchanged intent, numbered **#1–#82**.
