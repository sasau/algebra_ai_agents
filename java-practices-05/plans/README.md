# Create your plan

The root `plan.md` does not exist yet. Creating it is part of the exercise.
Use the assignment's rules and acceptance examples; do not treat this guide as
a completed execution plan.

Your plan must explain:

1. **Goal:** what a player can do in each mode, and the observable done condition.
2. **System:** React components, pure rule/computer functions, state owner and
   browser event → validated transition → render path. Include a small diagram.
3. **Order:** small steps with stable IDs, prerequisites and a runnable result.
   Explain why each step comes before the next; choose your own number of steps.
4. **Contracts:** legal moves, outcomes, computer priority/tie rules, reset/mode
   behavior, interfaces and required tests. Keep requirements separate from code.
5. **Ownership:** coordinator, React builder, tester and verifier; one active
   worker at a time. Identify who may edit each file, including package/config files.
6. **Verification:** exact commands and expected observations for each step;
   distinguish rule tests, browser assertions and production-bundle checks.
7. **State and effects:** how to avoid mutation, double computer moves, stale
   callbacks after reset and StrictMode-related duplicate effects.
8. **Progress:** plan/step files, `log.md`, source/evidence references, accepted
   commits and a handoff a fresh session can use.
9. **Limits:** a stop boundary, three total attempts per step by default
   (initial attempt plus two repairs), and escalation of an unresolved failure.
10. **Tooling:** compatible exact dependency versions, lockfile, browser install
    command, local server lifecycle and the required npm scripts.

For each step, create a file using [steps/README.md](../steps/README.md). Create
the two contracts described in [contracts/README.md](../contracts/README.md).
Add a pending row for every chosen step in [log.md](../log.md).

A useful plan separates a testable rules increment from the React integration
that consumes it. It also budgets time for browser verification and recovery.
It should not require a model call during gameplay or add a backend to solve
a browser-state problem.

If model choice or token budgets matter, name only models available in your
harness and distinguish estimates from reported usage. Use bounded role inputs:
the active step, relevant contracts, current candidate and needed evidence.
Do not copy the whole conversation into every assignment.

Planning ends with the plan ready for student review. Implementation steps are
still pending. A plan document, a proposed test and an expected output are not
evidence that a build or test has happened.

