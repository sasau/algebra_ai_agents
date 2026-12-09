# Detailed step format

Create one `NN-short-name.md` per step chosen in your plan. This directory does
not supply a preselected implementation sequence.

Each step contains:

- Stable ID, goal, dependencies and the smallest visible/testable result.
- Required inputs: contract sections, current base commit and source paths.
- Scope and exclusions; allowed files for the React builder and tester.
- Interfaces/state transitions to introduce or consume, including failure behavior.
- Acceptance requirements from `acceptance.md`, with exact commands and observations.
- Evidence directory: `evidence/step-NN/attempt-NN/` with a new directory per attempt.
- Return format, intended local commit message, next action and stop condition.

Use this task envelope when the coordinator assigns a role:

```text
Step / goal:
Attempt / role:
Base commit / current candidate:
Relevant contracts and source:
Allowed files / forbidden edits:
Required output:
Checks / expected observations:
Evidence path:
Return: files, commands/exits, actual results, limits, next action
Stop: return this assignment only; do not delegate or commit
```

The step ID and goal stay fixed across build, test and verification. A role is
not a new product feature; an individual tool call is not a whole step.

