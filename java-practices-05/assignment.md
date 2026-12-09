# Assignment — React Tic-Tac-Toe in two modes

Build a small, clear game that someone can open in a browser and play without
instructions from the developer. Your first deliverable is a reviewed plan;
your second is the verified implementation of that plan.

## The visible game

Use a 3 × 3 board and the marks X and O. Make the two mode choices visible and
label them **Player vs player** and **Player vs computer**. Default to player
vs player on first load. X starts every new round.

| Mode | Who acts |
|---|---|
| Player vs player | A person places X, another places O, alternating on one device. |
| Player vs computer | The person places X; browser game logic places exactly one O response. |

Show the active mode and whose turn it is. Show a clear X-win, O-win or draw
message when the round ends. Indicate the winning cells without relying only
on color. Keep the finished board visible until the player restarts or changes
mode. Provide an always-available **New game** control.

## Rules the application owns

- Accept a move only in an empty cell, during an active round, from the actor
  allowed to move. An ignored move changes neither the board nor the turn.
- Check all three rows, all three columns and both diagonals for a winner.
  Check for a win before declaring a full board a draw.
- Once a round is won or drawn, later board actions cannot change it.
- New game clears the board and outcome, keeps the selected mode and starts X.
- Changing mode starts a fresh round in the selected mode, with X to move.
- A computer response occurs only after a legal human move that leaves the
  round active. It must not respond after a human win or a draw.
- A restart or mode change invalidates any pending computer work. A response
  from the previous round cannot place a mark on the new board.

The mode choice is local pass-and-play versus local computer play. Networked
multiplayer, accounts, a Java server, databases, saved scores and deployment are
outside the core assignment.

## Computer policy — ordinary browser code

Use a deterministic policy, in this order:

1. If O can win with one legal move, take it.
2. Otherwise, if X can win next turn, block a winning cell.
3. Otherwise, take the center if available.
4. Otherwise, take the first available corner: top-left, top-right,
   bottom-left, bottom-right.
5. Otherwise, take the first available edge: top, left, right, bottom.

If more than one immediate win or block is available, choose the lowest cell
number in the diagram below. A full or terminal board has no computer move.
The decision function must not mutate its input board. This policy is predictable
and testable; it is not a claim of unbeatable play. Minimax can be a later extension.

```text
1 | 2 | 3
--+---+--
4 | 5 | 6
--+---+--
7 | 8 | 9
```

These are human-readable cell numbers. Your code may use indices 0–8, but keep
the conversion explicit in fixtures and browser labels. No model or API call
chooses moves during play.

## React and application structure

Use React with JavaScript/JSX and Vite. Separate pure game rules and the computer
decision from React rendering. Keep one authoritative game state; do not let
separate components maintain competing copies of the board or outcome.

```mermaid
flowchart LR
    A[Mode choice or cell button] --> B[React controller]
    B --> C[Rules validate the action]
    C --> D[Next game state]
    D --> E[React renders board and status]
    D --> F{Active computer turn?}
    F -->|yes| G[Choose a legal O move]
    G --> C
```

Choose and document a state shape: board, mode, turn, outcome and any identity
needed to distinguish rounds. Explain who owns transitions. Derive values from
the board where practical rather than letting duplicate state drift.

Possible module boundaries are `src/game/rules.js`, `src/game/computer.js`,
`src/game/reducer.js`, `src/App.jsx` and `src/components/Board.jsx`. These are
suggestions, not supplied files or a required implementation shape.

Avoid stale-state bugs when events happen rapidly. React development StrictMode
may rerun effects; this must not produce an extra O move. If you schedule a
computer response, cancel it during cleanup and reject a stale round/turn when
applying it. Do not put random moves or side effects inside a reducer or render.
An immediate response is acceptable; a deliberate visual delay is optional.

## A usable interface

Use actual buttons or equivalently accessible controls for cells and actions.
Expose a label such as “Row 1, column 2, empty” or “Row 1, column 2, X”. Make mode
selection, cells and New game operable with the keyboard. Keep a visible focus
indicator. Announce turn and outcome changes with an appropriate live status.
After a keyboard move, keep focus useful rather than losing it to the page body.

Use readable text and distinct X/O marks. At 360 px mobile width and a desktop
viewport, all controls must fit without horizontal scrolling. Disabled styling
helps explain unavailable moves; the game rules must also reject invalid actions.
The interface should remain understandable without knowing React or agent roles.

## Plan before implementation

Choose your own increments and dependency order. Use [planning guidance](plans/README.md)
and [step format](steps/README.md). Identify the first runnable milestone, the
first verified two-player round, how computer play depends on the game engine,
and which checks catch reset/mode/effect bugs. Explain every acceptance condition
with an observable result, not “looks correct.”

Select compatible package versions, unit-test runner, browser installation
steps and exact commands. Prefer Node's built-in test runner for pure JavaScript
rules; Playwright tests the rendered React app. A different unit runner requires
a short rationale and exact dependency pins. No real model calls are needed for
application tests.

Final acceptance uses [acceptance.md](acceptance.md). Optional features come only
after both required modes pass all core checks.

