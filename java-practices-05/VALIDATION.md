# Starter preparation validation

Prepared 2026-12-09 for `java-practices-05` in the student practices repository.
The requested product is React/JavaScript browser Tic-Tac-Toe with local
player-vs-player and player-vs-computer modes. No Java backend is required.

## What this starter contains

The student starter has 23 files (excluding the separate reference/ directory): requirements and acceptance examples; planning/step/contract guidance;
initial progress log; kickoff, execution, continuation, stop and resume prompts;
checkpoint/recovery protocols; evidence guidance; four native Claude Code role
profiles; workspace instructions; ignore rules; and this validation record.

The root execution plan, package manifest, application source and tests are
student-created deliverables. They are intentionally absent from the student starter. This starter does
not contain a completed game, completed build plan, installed packages, local
Git history or simulated application test outputs.

## Checks performed

- Confirmed all 23 expected files and four correctly named agent profiles exist.
- Checked local Markdown links, closed fenced blocks and authored whitespace.
- Confirmed the initial log is planning_not_started with STOP_AFTER=PLAN and no
  accepted implementation checkpoint.
- Independently checked the three published player-vs-player sequences: X win,
  O win and draw, with no illegal move or earlier terminal state.
- Checked the four computer fixtures against the specified priority order:
  win before block, immediate block, center and first available corner.
- Reviewed role ownership: builder edits application; tester writes new tests;
  verifier checks exact files/results; coordinator accepts and checkpoints.
- Reviewed React-specific acceptance for authoritative state, immutable rules,
  duplicate effects, stale work after reset/mode change and both game modes.
- Kept implementation checkpoints pending and the reference computer policy
  labelled deterministic rather than unbeatable.

These are checks of the **exercise documents and worked examples**. At starter preparation, no React
application was built or run, and no unit or Playwright game tests were executed.
Students must supply that evidence for their own implementation. Required
browser or production checks that cannot run remain NOT RUN, not PASS.

Current dependency versions are deliberately not invented here. During planning,
students select versions compatible with their Node environment and record exact
pins, lockfile and browser setup in the design contract.


## Added instructor reference

The separately authored [reference solution](reference/README.md) includes the
React game, locked dependencies, tests and its own [validation](reference/VALIDATION.md).
The results above describe the original starter, not that implementation. The
README copy commands exclude reference/ so students begin with the same pending
planning exercise. Student log.md and requirements remain unchanged.
