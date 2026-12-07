# Agent Team Charter

How the 136-feature backlog in [TODO.md](../TODO.md) gets built without
collisions, hidden risk, or fake progress.

- **Lead Orchestrator:** one owner for scope, merges, deploys, and the board.
- **Subagents:** one task, one worktree, one file set, one report.
- **Rule:** no agent touches another agent's worktree, the main checkout, or
  production. The Lead alone merges and deploys.

---

## 1. Standing squads

Squads are ownership areas, not chat rooms. A subagent is assigned to one squad
for one task at a time.

| Squad | Owns | Backlog |
| --- | --- | --- |
| **Foundation** | env, flags, health, logs, error boundaries, payload validation, contract tests | 57, 58, 59, 60, 120, 132, 135 |
| **Data** | conversations, messages, search, workspaces, folders, export/import, quota, audit | 1–10, 107, 108 |
| **Chat UX** | composer, model picker, streaming, prompt library, palette, templates, meters | 11–30, 91, 106 |
| **Craft & A11y** | layout, responsive, visual regression, states, motion, keyboard, i18n | 71–76, 83–88, 95–100 |
| **Trust & Perf** | CSP, CSRF, rate limits, isolation, CI scanning, budgets, virtualization | 49–56, 65–70, 121–125 |

**File ownership is per task, not per squad.** Two agents never edit the same
file in the same wave. If a task needs a shared file, it waits for the next wave
or the Lead makes the shared edit once.

---

## 2. Task protocol

Each task follows the same eight steps:

1. **Scope** — read the TODO entry and its “Done when”.
2. **Isolate** — work only in the assigned git worktree.
3. **Inspect** — read every caller of the code you will touch before editing.
4. **Plan** — post a 5-line plan in the task report; climb the ponytail ladder.
5. **Build** — smallest diff that satisfies the acceptance check. No new
   dependency, migration, auth change, or TanStack workaround without Lead
   approval.
6. **Verify** — `typecheck`, `lint`, `test`, `build` in the worktree.
7. **Commit** — one commit, `feat(<id>): <imperative summary>`, no push.
8. **Report** — branch, SHA, files, gate results, acceptance evidence, risks,
   deferred items. Silence is not a status.

---

## 3. Risk protocol (stop and ask)

The agent stops and reports options instead of guessing when a task needs:

- a **database migration** or schema change,
- an **auth-on** path or a change to `VITE_AUTH_ENABLED`,
- a **new dependency**,
- a change to **CSP, the Grok injector, or `PreviewHostBridge`**,
- a **TanStack Start / Vite / Nitro build-internals** workaround,
- a **secret, paid API call, or production data write**,
- more than **~400 changed lines**.

“No rush” means a blocked task is a valid outcome. A risky patch is not.

---

## 4. Merge train

1. Agent finishes in its worktree and reports.
2. Lead reads the full diff and rejects scope creep.
3. Lead runs the gates in the worktree.
4. Lead merges **one branch at a time** into `master`, in dependency order.
5. Lead runs the full gate suite on `master` after each merge.
6. Lead pushes once per merge batch, waits for Vercel `READY`, then smoke-tests
   routes, title, auth-off, and runtime logs.
7. Lead flips the TODO checkbox only after production evidence exists.
8. Board moves to Done with the deploy ID.

Conflict rule: if two tasks need the same file, the earlier momentum item keeps
it; the other is re-scoped or delayed. No “merge conflict cleanup” commits.

---

## 5. Definition of done

A feature is Done only when **all** are true:

- The “Done when” line in TODO.md is demonstrably true.
- Gates pass: typecheck, lint, tests, build, `npm audit`, `check:auth`.
- No fake UI, no dead button, no placeholder data.
- Shared-workspace safety: no personal data, no auth assumptions.
- PGLite path still works when `DATABASE_URL` is absent.
- Production smoke and 30-minute runtime logs are clean.
- TODO checkbox and board row both updated.

---

## 6. Transparency

- The board (`SPRINT_01.md`) is the single status source.
- Every claim carries evidence: gate output, route status, deploy ID, or log
  window.
- Blockers are reported with the exact file/line and two options.
- No agent reports “done” without a commit SHA and gate results.
