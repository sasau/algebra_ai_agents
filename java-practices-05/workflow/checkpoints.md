# Checkpoints — preserve a checked result

## Planning is a separate learning stage

The initial task creates the student's plan, contracts and detailed steps. It
does not create the React application or run nonexistent application tests.
Keep every implementation step pending and stop for student review. A later
execution instruction identifies a reviewed plan and explicit STOP_AFTER.

## Establish the independent Git history

Before any initialization, run `git rev-parse --show-toplevel` in the intended
workspace. If it identifies the shared practices repository or another parent,
do not initialize or commit there. Use a fresh independent copy.

In an independent workspace with no Git history, execution authorization permits
`git init` and the documentation baseline. Check the starter, reviewed plan,
contracts and pending log; record actual Node/npm/tool versions. No React tests
exist yet, so do not claim this is a tested application baseline.

Record intent, explicitly stage the reviewed starter/planning files and new
planning evidence, inspect the staged diff, then commit
`baseline: record reviewed tic-tac-toe plan`. Capture the actual commit hash.
Record it in the live log and carry that small log update into the next checkpoint.
If Git already exists here, reconcile its actual history instead of initializing
or importing the baseline again. Preserve unrelated files.

## Accept one implementation step

States: `pending → in_progress → verified → complete`. A failure sets `failed`;
an immediate interruption sets `interrupted`. Resume the same step with a new
attempt. `verified` alone does not release dependent steps.

1. Read the active step, dependencies and STOP_AFTER. Check Git, log and source.
   Record the base, attempt, goal, allowed paths and checks before dispatch.
2. Assign the React builder. Inspect its completed candidate return, then assign
   the tester to write/run the required tests. The coordinator receives both.
3. If tests fail, preserve results and route a bounded repair to the correct
   owner. A known failure does not need a verifier call before repair. After
   repair, run fresh checks on the changed candidate. Keep the same step scope.
4. Assign the verifier to inspect source, tests and actual checks. Run the active
   step's focused tests, all implemented regression checks and required browser
   observations. Final acceptance also requires the production-build checks.
5. Require real nonzero tests for checks that should exist at this step, zero
   required failures/skips, correct observations and a source/test hash manifest.
   An unavailable check is NOT RUN and leaves the step unaccepted.
6. Review the diff and evidence. Confirm that the tested source, tests, package
   manifest/lockfile and relevant configuration still match their recorded hashes.
   Record `verified`, the intended commit message and `checkpoint: this commit`.
7. Explicitly stage reviewed files only. Exclude dependencies, generated output
   and local server/browser scratch files. Inspect staged diff and whitespace;
   commit with this step's message. A commit failure keeps the step verified.
8. Read the actual new hash and confirm the commit contains the intended source,
   tests, evidence and verified log. Record `complete` plus that hash in the live
   log. Carry this confirmation into the next checkpoint; it is the expected
   remaining dirty file at a stop boundary. Do not amend to make a commit contain
   its own future hash.
9. Report checks, evidence, hash and next action. Stop at STOP_AFTER. Only an
   accepted predecessor permits its dependent step to begin.

Use at most three attempts per step by default: one initial attempt and two
repairs. Further attempts require an explicit revised instruction. Optional
features, weaker checks and changed requirements are not repairs.

## Capture evidence as tools run

Create a new `evidence/step-NN/attempt-NN/` directory. Keep:

- `verification.md`: requirement, expected/observed behavior, actual verdict,
  tested base/candidate, test counts, skipped/not-run checks and next action.
- Command records: timestamp, working directory, exact command, exit code,
  stdout/stderr paths and relevant Node/package/browser versions.
- Verbatim `.stdout.txt` / `.stderr.txt` outputs and browser assertions/results.
- A SHA-256 manifest of application/test files, dependency manifest/lockfile
  and configuration affecting the run. Link relevant screenshots or traces.

Do not record secrets or private model reasoning. Preserve failed outputs;
never replace them with a later pass under the same filename. Capture real
command exits, not the status of `tee`. If a shell variable is needed, use
`rc`; do not assign zsh's read-only `status` variable.

Raw tool output can contain trailing whitespace. Preserve it byte-for-byte;
check authored/staged files while excluding only verbatim evidence text:

```sh
git diff --check -- . ':(exclude,glob)evidence/**/*.txt'
git diff --cached --check -- . ':(exclude,glob)evidence/**/*.txt'
```

## Save a useful handoff

The log gives current phase, mode, stop boundary, active step/attempt/worker,
last accepted commit, pending work and next action. Evidence supplies detailed
observations. The plan/contract supplies standing requirements. A fresh agent
loads the relevant pieces instead of relying on the previous conversation.

