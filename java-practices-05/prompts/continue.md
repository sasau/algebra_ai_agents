# Continue to another checkpoint

Replace `<STEP_ID>` with a later step in the reviewed plan. This continues the
existing project; it does not authorize an unrelated feature or a new plan.

```text
Continue as the Java 05 orchestrator.
MODE=EXECUTE
STOP_AFTER=<STEP_ID>

Read AGENTS.md, log.md, the reviewed plan, active contracts and evidence.
Reconcile the last accepted commit, current diff and any active worker.
Preserve partial changes. Resume the earliest eligible unfinished step;
do not repeat or assume acceptance from a past chat message.

Follow the build/test/verify/checkpoint protocol through the new stop point.
Keep both required modes and existing assertions intact. Report actual
results, accepted hashes, limits and the next action. Do not push.
```

