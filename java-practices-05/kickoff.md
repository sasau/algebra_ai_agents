# Planning kickoff

Paste into the main coding-agent conversation in your independent workspace.

```text
Act as .claude/agents/orchestrator.md for Java 05.
MODE=PLAN
STOP_AFTER=PLAN

Help me create my own plan for the React/JavaScript browser Tic-Tac-Toe game.
Read AGENTS.md, assignment.md, acceptance.md, log.md and the guidance under
plans/, steps/, contracts/ and workflow/. Inspect the files and available
Node/npm/browser tools. There is no application or test suite yet; do not
invent a baseline test result or copy the Java 04 transport implementation.

Plan both local player-vs-player and player-vs-computer modes. Use React and
Vite, with pure game/computer logic and one authoritative game state. Include
the exact computer priority/tie policy, terminal locking, reset/mode changes,
keyboard use, responsive layout and React effect/StrictMode risks.

Create root plan.md, detailed step files, contracts/game.md and
contracts/design.md. Choose and justify your own step order and module
interfaces. Specify exact compatible dependency versions and npm commands,
unit/browser/production checks, role ownership, task envelopes, evidence,
three-attempt repair limits, local checkpoints and stop/resume behavior.
Use the acceptance fixtures as requirements, not as observed test results.

Update log.md with pending steps and a clear next action. Change planning
documents and new planning evidence only. Do not create application/test
code, install packages, initialize Git, commit or dispatch implementation
workers. Explain the plan and any unresolved tooling choices. Stop for my
review; implementation needs a separate instruction and explicit stop point.
```

