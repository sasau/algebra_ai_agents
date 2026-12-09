# Resume in a fresh session

```text
Act as the Java 05 orchestrator. Recover this exercise from disk.
Read AGENTS.md, log.md, the available plan/contracts and workflow/recovery.md.
Inspect the Git root, current files, diff, accepted commits and real evidence.
Confirm any recorded worker has stopped before starting another.

If planning is unfinished, continue planning only. If a reviewed plan exists
but execution was not authorized, report readiness without implementing.
If execution was authorized, recover the active step and saved STOP_AFTER;
an already reached stop boundary is not permission to start another step.

State what is known, what is unverified, which evidence matches the current
source and the next action. Refresh checks after code or test changes.
Do not reconstruct success from memory of the conversation, restart the
whole project, reset partial work, duplicate a commit or push anything.
```

The last execution instruction's scope remains in force. A new stop boundary
comes from [prompts/continue.md](prompts/continue.md), not from elapsed time.

