# Recovery — continue from actual files

Read AGENTS.md, log.md, the reviewed plan and relevant contracts. Inspect before
changing anything:

```sh
git rev-parse --show-toplevel
git status --short
git log --oneline -10
git show --stat HEAD
git diff
git diff --cached
```

A new independent copy may legitimately have no Git repository, or no HEAD
after interrupted initialization. Read its files and baseline intent. If Git
names a parent repository, stop execution there; never initialize a nested one.

| Observed state | Next action |
|---|---|
| No plan, or partial planning documents | Finish planning and keep implementation pending. |
| Plan ready but execution not authorized | Report readiness; do not begin the build. |
| Execution authorized, documentation baseline absent | Complete that baseline once; do not claim application tests exist. |
| Active, failed or interrupted step | Preserve partial files, inspect the same scope and start a fresh evidence attempt. |
| Verified, but intended commit absent | Check source/staging and refresh stale evidence before committing once. |
| Commit exists, live log still says verified | Match its base, changed files and evidence; record the observed hash without a duplicate commit. |
| Log says complete but commit/evidence mismatches | Reconcile the discrepancy before any successor step. |
| Saved STOP_AFTER already reached | Report the checkpoint; wait for a new continuation boundary. |
| Unexpected edits | Identify and preserve them; do not blanket-stage or discard them. |

An agent's earlier success message is not evidence. Match assertions and results
to the actual source/test versions. New source, test, package or relevant config
changes invalidate older verification. The plan, log and evidence are different
records; a plausible summary cannot repair a missing one.

Before starting another worker, reconcile the saved task ID and confirm the old
worker stopped. Stop only this exercise's identified processes. Vite/preview and
browser processes from an old session may still hold a port; inspect them rather
than killing unrelated processes. Let the test fixture close its own servers.

A persisted notebook does not restore an in-memory browser game or a running
dev server. Restart the server when needed, open a fresh browser page and rerun
the relevant scenario. If pending computer work is under test, control its
clock/lifecycle; do not assume a screenshot restored that runtime state.

Never use reset, clean, amend or fabricated hashes/results to make recovery
look complete. Record what is known, what remains unverified and the exact next
action. Respect direct stop requests and any unavailable permission/tool.

