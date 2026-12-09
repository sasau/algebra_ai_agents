# Tic-Tac-Toe — React reference

A complete worked solution for [Java practice 05](../README.md). Play with a
friend on the same device or against the computer. Everything runs in the
browser: React renders the interface, and ordinary JavaScript chooses moves.

## Run it

Use Node.js **22.12 or newer** and npm. In this local checkout, run:

```sh
cd /Users/auscumlic/Development/algebra/practices/java-practices-05/reference
npm ci
npm run dev
```

For another checkout, replace the first path with your own
`java-practices-05/reference` directory. From the practices repository root,
use `cd java-practices-05/reference`.

Open **http://127.0.0.1:4173**. Stop the server with Ctrl+C. Internet access is
needed to install dependencies; playing does not need a backend or API key.

- **Player vs player:** take turns as X and O on one screen.
- **Player vs computer:** you play X; the computer places O after a short pause.
- **New game:** clear the board and keep the mode. Changing mode also starts a
  new round. X always starts.

The computer tries to win, block a win, take the center, take a corner, then
take an edge. It follows the assignment's fixed order and can be beaten.

## Verify and build

Install the matching test browser once:

```sh
npx playwright install chromium
npm run check
```

On Linux, use `npx playwright install --with-deps chromium` if browser system
libraries are missing. Tests start and stop their own local servers; leave ports
4173 and 4174 free. An existing local Google Chrome can optionally be used with
the environment variable `PLAYWRIGHT_CHANNEL=chrome`.

| Command | What it does |
|---|---|
| `npm test` | Runs the pure JavaScript rules, state and computer tests. |
| `npm run test:browser` | Builds, then tests the development app and production preview. |
| `npm run check` | Runs unit tests and the complete build/browser gate. |
| `npm run build` | Creates the static site in `dist/`. |
| `npm run preview` | Serves `dist/` at **http://127.0.0.1:4174**. Build first. |

Exact dependency versions are pinned in `package.json` and `package-lock.json`.
See [VALIDATION.md](VALIDATION.md) for the measured results and review limits.

## How the code fits together

```mermaid
flowchart LR
    A[Cell or mode button] --> B[Reducer validates action]
    B --> C[One state: board, mode, round ID]
    C --> D[Rules derive turn and result]
    D --> E[React displays board and status]
    C --> F{Computer's turn?}
    F -->|yes| G[Effect schedules O move]
    G --> B
    H[Reset or mode change] --> B
    H -. cancels old timer .-> G
```

| File | Responsibility |
|---|---|
| [rules.js](src/game/rules.js) | Detect all eight winning lines, a draw, and whose turn follows. |
| [computer.js](src/game/computer.js) | Choose a legal move with the required deterministic priorities. |
| [reducer.js](src/game/reducer.js) | Accept valid actions and reject illegal or stale moves. |
| [App.jsx](src/App.jsx) | Own state, schedule the computer response, display controls and status. |
| [Board.jsx](src/components/Board.jsx) | Render labelled, keyboard-operable cell buttons. |
| [styles.css](src/styles.css) | Responsive layout, visible focus, marks and winning indicators. |

The board contains nine values: `null`, `"X"` or `"O"`. Code uses indices 0–8;
the assignment uses cell numbers 1–9. Turn and outcome are calculated from the
board, so they cannot drift away from the marks on screen.

Each move includes a round ID and the number of marks already placed (`ply`).
For example, after X's first move the pending O action expects round 0, ply 1.
New game creates round 1. Even if the old callback was already queued, the reducer
rejects its round 0 action. Within one round, the ply check rejects duplicate
responses. Effect cleanup also cancels the old timer. Development StrictMode
remains enabled to exercise React's lifecycle checks.

Cells use `aria-disabled` to describe unavailable actions while retaining
keyboard focus. The reducer still guards moves; visual styling is not a rule
check. Turn and result changes use a live status, and winning cells have an
underline and accessible label as well as color.

## Use in the practice

Read the reference after making your own plan or when comparing a completed
solution. [PLAN.md](PLAN.md) explains this implementation's sequence and
contracts. The starter's planning log remains untouched; this reference does
not represent a student's completed checkpoints or stop/resume demonstration.

No scores, persistence, online multiplayer or minimax search are included.
