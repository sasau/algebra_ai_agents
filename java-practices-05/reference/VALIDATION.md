# Reference validation — 2026-12-09

The reference passed the complete automated gate and a clean-copy installation.
These results describe this implementation, not a student's pending exercise.

## Environment and commands

Measured gate environment: Node **v26.14.0**, npm **11.21.3**, macOS arm64;
React and React DOM **19.3.1**, Vite **7.3.8**, Playwright **1.65.2**.
Browser checks used Playwright's Chromium **159.0.8154.6**, revision **1255**.
The documented minimum Node version follows package compatibility; the gate
was run on the version above, not every supported Node release.

| Check | Actual result |
|---|---|
| `npm test` | Exit 0: **48 passed**, 0 failed, 0 skipped. |
| `npm run test:browser` | Exit 0: production build succeeded; **48 passed**, 0 failed, 0 skipped. |
| Fresh-copy `npm ci --offline --cache=/tmp/java05-npm-cache --no-audit --no-fund` | Exit 0: installed from the populated package cache using the lockfile. |
| Fresh-copy `npm run check` | Exit 0: **48 unit + 48 browser** checks and the production build passed again. |

The initial dependency install used the public npm registry. All lockfile
download URLs point to `registry.npmjs.org`; no private registry is required.
The fresh-copy run contained no installed packages or generated build output
before `npm ci`. Its offline flag reuses downloaded packages, not an old
`node_modules` directory. For normal use, follow `npm ci` in the README.

Browser installation used `npx playwright install chromium` with
`PLAYWRIGHT_BROWSERS_PATH=/tmp/java05-playwright-browsers`. This environment
variable was also supplied to local browser runs; users can omit it and use
Playwright's default browser cache. The machine's npm configuration emitted
an unrelated `always-auth` warning and lifecycle-script notices. Installation,
build and test commands still exited successfully; no config was changed.

## What the checks establish

- All eight lines for X and O, win before draw, legal move ownership,
  immutability, terminal locks and fresh rounds.
- Independent bit-mask checks over **5,478 reachable boards**, reducer moves
  in both modes, and **2,097 active O-turn positions** for legal computer moves
  and immediate win/block priorities. Fixed fixtures also check center,
  corners, edges and deterministic ties.
- **16 browser scenarios × 3 projects:** development at 1366 × 768 and
  360 × 800, plus production preview at 1366 × 768. Each project plays complete
  X-win, O-win and draw rounds in both modes through the actual UI.
- Exactly one O response, ignored invalid clicks, reset and mode changes before
  the old timer fires, and a new round at the same move count as the old one.
  Tests advance a controlled clock instead of relying on guessed sleeps.
- Keyboard mode selection, cell action and restart; focus retention and visible
  focus; live status and cell labels; horizontal fit and reduced motion.
- No application exceptions, console errors, failed assets or remote HTTP
  service requests during tested scenarios.

No production state was seeded. The natural computer-mode rounds use these
one-based complete move sequences, with the computer placing every O:

| Result | X/O moves in order |
|---|---|
| Human X wins | `1, 5, 8, 3, 7, 4, 9` |
| Computer O wins | `1, 5, 2, 3, 4, 7` |
| Draw | `1, 5, 2, 3, 7, 4, 6, 9, 8` |

The coordinator visually inspected the production UI on desktop and mobile,
including a mobile X-win round. The winning cells retain readable marks and
have an underline as well as color. Screenshots are supporting visual evidence;
the assertions above establish behavior.

## Evidence

- [Exact source/test/config hashes](evidence/candidate-source-sha256.json).
- [First gate commands and exits](evidence/attempt-1/commands.json),
  [unit output](evidence/attempt-1/04-npm-test.txt),
  [build/browser output](evidence/attempt-1/05-npm-run-test-browser.txt).
- [Clean-install commands and exits](evidence/clean-install/commands.json),
  [install output](evidence/clean-install/install.txt),
  [complete check output](evidence/clean-install/check.txt).
- [Independent source review](evidence/review/review.md).
- Visual review: [desktop](evidence/desktop.png), [mobile](evidence/mobile.png),
  [mobile winning round](evidence/mobile-win.png).

Separate builder, tester and read-only verifier roles were used sequentially.
The coordinator owns the final handoff. No commit, push, deployment or student
stop/resume demonstration was performed or claimed.

## Limits

Automated browser coverage is Chromium on macOS. Firefox, Safari, physical
mobile devices and screen-reader software were not tested. Mobile coverage
uses an emulated viewport and touch context. The computer follows the specified
heuristic and is not unbeatable. No network multiplayer or persistence is part
of this reference.
