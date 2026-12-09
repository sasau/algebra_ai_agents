# Independent reference review

Reviewed 2026-12-09 by `/root/react_reference_verifier`, after the builder and
tester returned ownership. Application, tests, packages and configuration were
read-only throughout this review. No blocking findings.

## Exact candidate

All 19 entries in [the candidate manifest](../candidate-source-sha256.json)
match the reviewed files. Manifest SHA-256:
`f7323d6c119f8e7b6d1ea3ae79779b00df44f39e845869fdc26faa486ec37966`.
This identifies the source, tests, assets, lockfile and build/browser configuration;
final documentation and delivery bookkeeping are outside that manifest.

## Findings and evidence

- The reducer owns one board, mode and round identity. It derives turn/outcome,
  rejects wrong actors, occupied/out-of-range cells and terminal moves, and
  returns new board arrays only for legal moves. Round and ply tokens reject
  obsolete and duplicate replies, including a new round at the same move count.
- The React effect schedules O only for an active computer turn, cancels its
  timeout on cleanup, and dispatches the captured identity. StrictMode is enabled.
  Reset and mode transitions clear the board and invalidate pending work.
- The computer follows win, block, center, corners and edges with ascending
  immediate-win/block ties. A separate review calculation used Lo Shu values
  (winning triples sum to 15), checking all 5,478 reachable boards and every
  active O turn: 2,097 cases, including 265 positional fallback cases. All matched.
  See [calculation results](independent-calculations.json). The three complete
  computer-mode fixtures reach human win, computer win and draw naturally; no
  injected application state or earlier terminal position was needed.
- Test expectations include the assignment's published rounds and independent
  bit-mask outcome checks. Isolated winning-line fixtures are labelled; ordinary
  policy/state fixtures are legally reachable. Browser tests inspect actual
  marks, labels, status and selected mode. Controlled clocks exercise pending
  reset/mode races and prevent guessed-delay assertions.
- Cell and mode controls use buttons, selected/disabled accessibility states,
  useful labels and retained keyboard focus. Live status, a visible focus outline,
  non-color winning underlines and reduced-motion CSS are present. Browser checks
  cover these behaviors and horizontal fit at 360×800 and 1366×768.
- Source inspection found no game network/model service calls. Browser hooks
  reject application errors, failed assets and unexpected remote HTTP requests.
- Reviewed [attempt 1 command records](../attempt-1/commands.json) and outputs:
  48 unit tests and 48 browser checks passed, zero failed/skipped; production
  build succeeded. All three projects run complete rounds in both modes,
  including the project served from production `dist/` by Vite preview.
- Reviewed [clean-copy records](../clean-install/commands.json): locked offline
  `npm ci` from a populated package cache and `npm run check` both exited 0.
  The latter again reports 48 unit and 48 browser passes plus production build.
  Exact package pins and the lockfile root agree.

## Limits

The coordinator executed the recorded full gates; this reviewer inspected their
actual outputs and independently ran the policy/fixture calculations, without
launching another server or claiming another browser run. Browser evidence is
Chromium on macOS, including mobile viewport emulation; Safari, Firefox, physical
mobile devices and a human screen-reader session were not checked. Clean install
used already downloaded package artifacts, not a second fresh network download.

No student commit history or student stop/resume demonstration was manufactured.
This is an instructor reference; the coordinator still owns final documentation,
installation and installed-file identity checks. Review makes no claim of
unbeatable computer play.
