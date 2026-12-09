# Reference implementation plan

This is the instructor's worked implementation of the adjacent assignment.
Students create their own plan in a separate starter copy. The reference has no
nested Git repository or copied student checkpoint history.

## Goal and boundaries

Build React/JavaScript Tic-Tac-Toe with local player-vs-player and
player-vs-computer modes, using Vite. X starts; a person plays X against O.
All game code runs in the browser, with no model/API/backend service. Preserve
the assignment's deterministic computer policy and all acceptance conditions.

## Ordered increments

| Increment | Result | Verification |
|---|---|---|
| 1. Rules and state | Pure board evaluation, turn derivation, legal transitions and deterministic computer selection. | Known win/draw rounds, all eight lines, wrong/stale actors, priorities, immutability and legal reachable states. |
| 2. React interaction | One reducer owns the game; components render mode, players, status and accessible cells. | Real browser actions for both modes, reset, switching, rapid input and keyboard focus. |
| 3. Computer lifecycle | A short scheduled O response is cleaned up and checked against round/ply identity. | Controlled browser clock plus stale action unit checks; development StrictMode cannot add a duplicate move. |
| 4. Presentation and delivery | Responsive design, production bundle, install/run docs and measured evidence. | 360 × 800 and 1366 × 768 views; production-preview games in both modes; no console/asset failures. |

## Interfaces and ownership

`src/game/rules.js` exports `WINNING_LINES`, `evaluateBoard(board)` and
`getTurn(board)`. The evaluator returns `status`, `winner` and `winningCells`.
Win detection takes precedence over a draw. Cells use zero-based indices in code;
the assignment's worked examples use one-based cell numbers.

`src/game/computer.js` exports `chooseComputerMove(board)` and a display-delay
constant. It returns a legal zero-based O move, or null on terminal/full boards.
Priority is win, block, center, corners [0,2,6,8], edges [1,3,5,7]. Immediate
win/block ties use the smallest index. Selection never mutates its input.

`src/game/reducer.js` exports `createInitialState(mode)` and `gameReducer`.
State contains the board, mode and round identity. Turn and outcome are derived
from the board. Human/computer move actions carry the round ID and number of
already played moves (ply) expected by the caller. Invalid, stale or terminal
actions return the current state unchanged. New game and changed mode increment
the round ID. Selecting the already active mode is a no-op.

React schedules a single computer response only on an active O turn in computer
mode. Cleanup cancels the timer; the reducer independently rejects obsolete
round/ply tokens. There are no state updates or side effects during rendering.
The application mounts under StrictMode in development.

Cell buttons retain keyboard focus with `aria-disabled` when unavailable.
Rules still guard every action. Mode controls expose their selected state;
the live status announces the active turn or final outcome. Winning cells have
a visible indicator beyond color. No internal agent/test terminology appears
in the product UI.

## Build/test/review responsibilities

The React builder owns source, local assets, index.html and Vite configuration.
The tester owns unit/browser tests and Playwright configuration, deriving
expectations from the assignment. The verifier reviews the exact resulting
candidate and runs relevant checks without repairing source. The coordinator
owns package setup, documentation, evidence and final installation.

Capture actual commands, exits, test counts, versions and source/test hashes.
Keep failures as authoring evidence, then rerun affected checks after repairs.
No candidate is described as verified merely because it compiles or looks right.

## Delivery boundary

Install the tested reference under `java-practices-05/reference/`. Exclude
dependencies, generated build output, browser caches and nested Git data.
Include the exact dependency lockfile, tests, run instructions and validation
record. Keep the starter's plan/log pending and document how students copy the
starter without bringing the reference into their exercise workspace.
