# Java 05 student-workspace rules

Read README.md, assignment.md, acceptance.md and log.md first. This is a
planning-first React/JavaScript browser-game exercise. There is no Java server,
React implementation, package manifest or completed execution plan in the student
starter. The separate reference/ directory is an instructor solution; explicit
reference-authoring or maintenance requests follow reference/AGENTS.md. Exclude
reference/ when creating a student workspace.

## Planning

Default MODE=PLAN and STOP_AFTER=PLAN. The main session acts as coordinator and
creates root plan.md, detailed steps, contracts/game.md and contracts/design.md.
Update log.md with pending steps and a useful next action. Inspect runtime/tool
availability and record real observations. Do not install dependencies, create
application/test source, initialize Git, commit or dispatch implementation
workers in planning mode. Stop with a reviewable student plan.

## Execution

A separate student execution instruction supplies a reviewed plan and explicit
STOP_AFTER step. Work in an independent copy outside the shared practices Git
repository. Check the Git root before initialization; never initialize a nested
repository or commit into a parent. Follow workflow/checkpoints.md. Never push.

The main session is the orchestrator; do not create a nested orchestrator.
It assigns react-builder, test-builder and verifier sequentially, receiving
each return before the next assignment. The tester writes new tests. Workers
do not delegate, commit or change log.md/plans/contracts. The verifier keeps
source/tests read-only and writes only new evidence in its assigned directory.
Only the coordinator accepts checkpoints, maintains progress and commits.

If native workers are unavailable, use the same responsibilities sequentially
and record execution_mode: sequential-role-fallback. Do not claim independent
review. No student implementation needs a separate runtime agent or LLM call.

Before dispatch, record step, attempt, base, role, paths and expected return;
require active worker = none. Save the actual task ID if the harness supplies
one. A queued acknowledgement is not completion. Confirm the worker has stopped
before transferring ownership. Do not launch replacements or helpers while a
worker or permission request is pending.

Use normal tool permissions. If a required tool/check is unavailable, record
the actual limitation and next action. Missing execution is NOT RUN, never PASS.
Do not bypass permissions or claim an unwritten log was saved.

## Implementation and evidence

Use React, JavaScript/JSX and Vite. Pin exact package versions and retain the
lockfile. Pure game and computer functions must be testable without React.
Keep one authoritative game state. Cover invalid moves, all eight winning
lines, draws, computer priorities and reset/mode/effect behavior. Do not remove
or weaken protected tests to obtain a pass. Follow the active step's ownership
for dependency/script changes; do not overwrite another role's package edits.

Each accepted step needs its specified checks on the exact candidate, real
nonzero tests where required, actual command exits, source/test hashes and
recorded observations. Retain failed attempts under new attempt directories.
Three attempts per step means the initial attempt and at most two repairs;
after that, report the unresolved issue and wait for a revised instruction.
Do not use test counts, screenshots or an agent claim alone as correctness proof.

Use workflow/checkpoints.md for verified → commit → completion. Use
workflow/recovery.md after interruption. Honor direct stops immediately,
preserve partial files, and record state if tools remain available. Never
reset, clean, amend or invent evidence to repair progress. End each boundary
with actual checks, accepted hash if any, remaining limits and the next action.

