# Acceptance — observe behavior, then save evidence

The tester writes assertions from these requirements and fixtures. Expected
results do not come from whatever the candidate happens to produce. The verifier
checks the exact current implementation and test files. No results below are
claims about an application already built by this starter.

## Game-rule tests

| Check | Required observation |
|---|---|
| New round in either mode | Nine empty cells, X to move, no winner/draw. |
| Legal move | Exactly the chosen cell changes; next actor is correct. |
| Occupied or out-of-range cell | Board and turn stay unchanged. |
| Wrong actor | A human cannot place O in computer mode or play during its turn. |
| Winning lines | All eight lines are recognized for both marks. |
| Full board with a winning line | Win, not draw. |
| Full board without a winning line | Draw. |
| Terminal state | Later actions cannot change the board or outcome. |
| New game | Board/outcome reset, same mode, X starts. |
| Mode change | Clean board, new mode, X starts; no old response can act. |

Do not construct impossible boards to prove ordinary turn behavior. Label isolated
line-detection fixtures separately from reachable whole-game states. Check
immutability where the contract promises it.

## Worked player-vs-player rounds

Cell numbers are 1–9, row by row, as in [assignment.md](assignment.md).

| Input sequence, alternating X/O | Expected result |
|---|---|
| `1, 4, 2, 5, 3` | X wins the top row on the fifth move. |
| `1, 4, 2, 5, 9, 6` | O wins the middle row on the sixth move. |
| `1, 2, 3, 5, 4, 6, 8, 7, 9` | Draw; no winning line. |

After each terminal round, try another cell and assert that the board is unchanged.
Then use New game and assert that every cell is empty and X starts.

## Computer-decision fixtures

These boards are reached after a human X move, with O to move. Test the pure
decision separately from React and from any display delay.

| Occupied cells | Expected O choice | Reason |
|---|---:|---|
| X: 1, 2, 9; O: 4, 5 | 6 | O wins now, taking priority over blocking X at 3. |
| X: 1, 2; O: 5 | 3 | Block X's immediate top-row win. |
| X: 1; O: none | 5 | No immediate threat; take the center. |
| X: 5; O: none | 1 | Center is occupied; take the first available corner. |

Also cover deterministic ties, legal empty-cell selection and no move on a
terminal/full board. For tie and fallback fixtures, establish reachability or
clearly explain the lower-level function contract being tested. Verify that
choosing a move leaves the supplied board unchanged.

## Real-browser checks

Use Playwright against an actually served React application. Read cell labels,
marks, selected mode and status; assert their values. A screenshot alone cannot
prove the game rules. Browser test names should identify the requirement.

| Scenario | Required browser result |
|---|---|
| First load | Both mode options, empty 3 × 3 board, PvP selected, X turn. |
| PvP X win, O win and draw | The worked sequences above produce the expected messages and locked final board. |
| Repeated click on an occupied cell | No overwritten mark, skipped turn or extra move. |
| Computer mode | A legal X move produces exactly one legal O response; the person never controls O. |
| Center response | Human X at 1 is followed by computer O at 5. |
| Human terminal move | No additional computer move after a human win or draw. |
| Computer terminal move | O-win/draw state is shown and later board actions are ignored. |
| New game in both modes | Empty board, X turn, selected mode preserved. |
| Switch either direction mid-round | New mode, empty board, X turn; previous round cannot leak a move. |
| Rapid input / StrictMode | No double O move, invalid extra X or stale board update. |
| Keyboard operation | Mode, legal cells and reset work without a mouse; focus and status remain useful. |
| Responsive layout | Controls fit at 360 × 800 and 1366 × 768; no horizontal overflow. |
| Console and resources | No application exceptions or failed application asset loads. |

For paths that are hard to reach through the normal deterministic opponent,
the plan may use an explicit test-only state fixture. Keep it separate from the
production UI, validate its legal state, and record which assertions used it.
Do not present a seeded-state check as evidence of a full naturally played round.

If the computer uses a delay, use a controllable clock or observable completion
condition. Test restart and mode change **before** the old response is applied,
then advance/settle it and assert that the new board remains unchanged. A guessed
sleep that happens to pass is not evidence against this race. If there is no
asynchronous response, document that design and test the actual transition path.

## Production build and independent review

Run a clean locked installation, unit checks, browser checks and production build.
Run at least one complete round in each mode against `npm run preview` serving
the built `dist/` output. A Vite development-server pass alone does not establish
that the production bundle works. Check that no backend/model service is called
by game code; the local static server and Vite's development connection are expected.

Record actual Node/npm/package versions, browser, commands, exits, nonzero test
counts, failures/skips and observed outcomes. Required checks that were not run
remain NOT RUN; no fixed test count is supplied in this starter. If a test fails,
retain its evidence and repair the same step before moving on.

## Final student handoff

Explain how to install, launch, test and build. Link the reviewed plan, current
source commit, test definitions/results and any limitations. Demonstrate one
stop/resume: a fresh agent reads the saved handoff, checks the source version and
continues from the next unverified action without inventing prior success.

