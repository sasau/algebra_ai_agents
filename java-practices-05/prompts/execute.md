# Execute a reviewed plan

Replace `<STEP_ID>` with the first boundary you want from your reviewed plan.
Run in an independent copy outside the shared practices repository.

```text
Act as .claude/agents/orchestrator.md for Java 05.
I have reviewed plan.md, steps/ and the game/design contracts and authorize
their implementation in this independent student workspace.
MODE=EXECUTE
STOP_AFTER=<STEP_ID>

Reconcile Git root/status, log.md, plan, contracts and evidence first.
Follow workflow/checkpoints.md to establish the documentation baseline if
it does not exist. Create the React/Vite project only in its planned step.

Build eligible steps in dependency order through STOP_AFTER. Assign the
react-builder, test-builder and verifier sequentially, with bounded inputs,
actual task IDs and explicit path ownership. Use and record sequential-role
fallback if native delegation is unavailable. Wait for completed returns.

Run the active step's real unit/browser/build checks. Retain failed evidence;
do not weaken the contract or call a missing test a pass. Require exact
source/test versions and evidence before accepting and committing a step.
Only the coordinator updates log.md and makes local commits. Honor direct
stops and normal permissions. Report the result and next action; do not push.
```

