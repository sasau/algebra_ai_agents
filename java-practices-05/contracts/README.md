# Contracts to create during planning

Create `game.md` and `design.md` here. They do not exist yet.

`game.md` translates [assignment.md](../assignment.md) into observable behavior:
initial state, actor/turn rules, eight winning lines, win-before-draw evaluation,
terminal locking, computer policy and tie order, restart and mode changes.
Include the worked cases from [acceptance.md](../acceptance.md).

`design.md` defines the state owner, module interfaces, pure/impure boundaries,
React component responsibilities, effect lifecycle, round identity if needed,
accessibility behavior, test fixtures and exact npm scripts. Record selected
package versions and why they work with the chosen Node version. The local
static-development server is tooling; there is no application backend.

Explain any ambiguity before implementation. Only the coordinator records a
reviewed contract revision. Do not quietly weaken a rule or expected result to
make a failing candidate pass. Keep the original failure and why a change was needed.

