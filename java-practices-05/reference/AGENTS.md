# Instructor reference scope

This directory contains the completed reference, separate from the student
starter. The parent's default MODE=PLAN / STOP_AFTER=PLAN applies to a student's
new exercise, not maintenance explicitly requested for this reference.

Keep the adjacent assignment and acceptance criteria authoritative. Preserve
exact dependency pins and lockfile. Use the parent's sequential builder,
tester and verifier responsibilities for implementation changes, with one
worker at a time and no worker delegation. Run meaningful checks for changes;
`npm run check` is the complete gate. Record actual results without changing
the student's pending log or inventing checkpoint commits.

Do not commit, push, deploy or add a backend unless explicitly requested.
