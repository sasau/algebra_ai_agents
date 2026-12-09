# Evidence is produced during the student run

No application test evidence is supplied here. Starter-document checks live in
[VALIDATION.md](../VALIDATION.md); they do not establish that a React game works.

During planning, record only actual environment inspections under `planning/`.
During execution, use a new `step-NN/attempt-NN/` directory for every attempt.
Follow [the checkpoint protocol](../workflow/checkpoints.md) for commands,
timestamps, exits, outputs, source/test hashes and expected versus observed values.

Screenshots help explain layout. Unit assertions establish rule cases. Browser
assertions establish rendered interaction behavior. A production-preview check
establishes that the built site runs. Keep their purposes distinct.

Preserve failed attempts. Mark unavailable checks NOT RUN. Do not copy a sample
expected output into a report and label it an observed result.

