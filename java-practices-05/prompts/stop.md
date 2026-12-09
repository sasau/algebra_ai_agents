# Stop prompts

To finish the current accepted checkpoint and then pause:

```text
Finish only the current step if its required checks succeed, save its evidence
and checkpoint, then stop. Do not start a successor or optional feature.
Record the current state and the exact next action in log.md.
```

To interrupt immediately:

```text
Stop now. Stop this exercise's active worker and test/dev server if running.
Preserve partial source, tests and failed evidence. Do not reset or clean.
If tools remain available, record the active step/attempt, actual worker
state, last completed check and next recovery action in log.md. Do not
claim an interrupted test or missing checkpoint succeeded.
```

If the process is terminated before it can save, a later session reconstructs
state from Git, files and evidence using [recovery](../workflow/recovery.md).

