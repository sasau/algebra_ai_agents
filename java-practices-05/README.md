# Java 05 — plan and build React Tic-Tac-Toe

Create your own build plan, then use your coding agent to implement a browser
game in small, checked steps. The game has two visible choices:

- **Player vs player:** two people alternate on the same device.
- **Player vs computer:** the person plays X; a local computer opponent plays O.

The folder continues the practice numbering. This exercise uses **React with
JavaScript**, not Java. Vite supplies local development and production builds.
All game rules and computer decisions run in the browser. No backend, account,
API key or model call is needed to play. The coding agent helps build the game;
it is not the opponent during play.

This is a **planning and build exercise kit**. The student starter includes
requirements, acceptance examples, agent roles and prompts. Students create
their own plan, React project, tests and completed game.

A separate [instructor reference](reference/README.md) now contains a runnable
worked solution. Use the copy instructions below to leave that solution out of
your student workspace.

## See the complete workflow

```mermaid
flowchart LR
    A[Read the game requirements] --> B[Create and review a plan]
    B --> C[Coordinator assigns one step]
    C --> D[React builder returns a candidate]
    D --> C
    C --> E[Tester writes and runs checks]
    E --> C
    C --> F[Verifier checks the exact result]
    F --> C
    C --> G[Save evidence and a local checkpoint]
    G --> H[Continue or resume later]
```

The coordinator sends and receives every role assignment. A failed check keeps
the current step open. `log.md` saves progress; the test runner supplies actual
evidence; Git preserves accepted source versions.

## Prepare an independent workspace

Use Node.js **22.12 or newer**, npm, Git, a current browser and a configured coding
agent. Select React, React DOM, Vite and Playwright versions compatible with your
Node version during planning; pin exact versions and commit the lockfile when
you create the project. Do not blindly install a moving `latest` dependency.

From the `algebra_ai_agents` repository root, copy the exercise to a **new**
sibling directory. The following destination must not already exist.

macOS/Linux:

```sh
test ! -e ../tic-tac-toe-work
mkdir ../tic-tac-toe-work
tar -C java-practices-05 --exclude='./reference' -cf - . | tar -C ../tic-tac-toe-work -xf -
cd ../tic-tac-toe-work
node --version
npm --version
git rev-parse --show-toplevel
```

Only run the copy after the first check succeeds. On Windows PowerShell:

```powershell
if (Test-Path ../tic-tac-toe-work) { throw "Choose a new destination" }
New-Item -ItemType Directory ../tic-tac-toe-work | Out-Null
Get-ChildItem java-practices-05 -Force |
  Where-Object { $_.Name -ne "reference" } |
  Copy-Item -Destination ../tic-tac-toe-work -Recurse -Force
Set-Location ../tic-tac-toe-work
node --version
npm --version
git rev-parse --show-toplevel
```

The Git command should report that this is not a Git repository. If it names a
parent repository, choose a destination outside it. The commands include hidden `.claude/` and
`.gitignore` files and exclude `reference/`. Do not run `npm install` yet: there is no package manifest
until the first implementation step creates the React project.

## First, plan

1. Read [assignment.md](assignment.md), [acceptance.md](acceptance.md) and
   [planning guidance](plans/README.md).
2. Start the coding agent in the independent copy. In Claude Code, use
   `claude --agent orchestrator` and paste [kickoff.md](kickoff.md).
3. Create your own `plan.md`, detailed step files and game/design contracts.
   All implementation steps remain pending in [log.md](log.md).
4. Review the plan. Explain its dependency order, state ownership, computer
   strategy, verification and recovery before beginning implementation.

`MODE` and `STOP_AFTER` in the prompts are workflow instructions, not CLI flags.
Planning stops at `STOP_AFTER=PLAN`; a separate student instruction starts the
reviewed build. This pause is part of the learning exercise.

## Then, build and verify

Use [prompts/execute.md](prompts/execute.md), replacing its stop point with a real
step from your reviewed plan. The coordinator assigns the React builder, tester
and verifier sequentially. The tester writes the new tests. If the harness
cannot delegate, perform those responsibilities sequentially and record that
the review is not independent.

Your created project must provide these commands:

| Command | Required behavior after the project has been created |
|---|---|
| `npm ci` | Install the exact locked dependencies in a fresh copy. |
| `npm run dev` | Serve the React app on loopback and print its local URL. |
| `npm test` | Run nonzero automated game-rule and computer-strategy tests. |
| `npm run build` | Produce the production site in `dist/`. |
| `npm run preview` | Serve that production build locally. |
| `npm run test:browser` | Run Playwright assertions for both modes and reset/mode transitions. |
| `npm run check` | Run all implemented required automated gates and fail if any gate fails. |

The initial bootstrap step may have only a smoke test. Its step contract must
say which checks exist; later steps add coverage. Final acceptance requires the
complete matrix in [acceptance.md](acceptance.md), including the production
build. Do not interpret missing tests, skipped tests or unavailable browser
automation as a pass.

Use [prompts/continue.md](prompts/continue.md) for another boundary,
[prompts/stop.md](prompts/stop.md) to pause and [resume.md](resume.md) after a
fresh session. See [checkpoint rules](workflow/checkpoints.md) and
[recovery](workflow/recovery.md). No push or deployment is part of the exercise.

## What to submit

- Your reviewed plan, detailed steps, contracts and explanation of the order.
- React source, exact dependency manifest/lockfile, tests and run instructions.
- Both playable modes with win/draw feedback, restart and mode switching.
- Actual unit/browser results and a short walkthrough of the production build.
- A progress log and one resume example that distinguishes saved findings from
  unverified work. Include accepted local commit hashes and evidence links.

Allow roughly 25 minutes for requirements/planning, 60 for the first build
increments and 35 for browser verification and handoff in a 120-minute class.
Continue unfinished checkpoints later; this allocation is not a claim that
every student will finish the complete build in one class.

See [starter validation](VALIDATION.md) for what was checked before distribution.

