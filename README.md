# AI Agents & Automation — Practices

Lab code for the *AI Agents & Automation* course at Algebra University College.
One folder per practice session.

```
algebra_ai_agents/
  practice-00/    Intro to LLMs — first API call, context, knobs, JSON
  practice-01/    What are agents? — guided comparisons, supplied tools and agent loop, independently verified container run
  practice-02/    Tools and MCP — shared reader, bounded workspace server, Docker-backed ticket store
  practice-03/    Agent architectures — explicit loop, evidence-based retries, sequential delegation
  java-pracitces-01/  Java Optional — create Maven project, prompts, skills, main examples and JUnit
  java-practices-02/  Java concurrency — supplied plans, narrated JUnit, thread experiments and Claude HTML explanations
  java-practices-03/       HTTP server — resumable Claude Code build, verified steps and local commits
  java-practices-05/       React Tic-Tac-Toe — plan, build and verify local two-player/computer modes
  local-models/   Shared free local backend — Ollama tutorial, doctor, tool probe and practice tests
  ...
```

## Extra Java practice

[java-pracitces-01](java-pracitces-01/README.md) teaches **Optional only** through
focused Claude prompts. Build the first example slowly: implement, add code
explanations, run manually, ask Claude to connect actual output to source, then
check expected behaviour in another prompt. Students create their first Java
specialist, Maven project, skills and CLI, then reuse them for later examples.
One 120-minute class covers creation, mapping and eager/lazy fallback; seven more
cases are guided follow-up. JUnit is added after visible main examples.
The kit supplies complete lesson conversations, fixed observations, wrapper seeds,
inactive examples and a separate final reference. Start with the module README
and WALKTHROUGH. Continue with [Java concurrency Practice02](java-practices-02/README.md).

[java-practices-02](java-practices-02/README.md) teaches Java concurrency through
illustrated problems and solutions, short copy/paste build-and-run actions and
actual console observations. Classroom specifications supply the implementation
details while prepared specialists and a Maven skill support the work. The Java 21
reference retains 16 narrated JUnit tests, equal-work platform/virtual comparisons
and dining philosophers with interruptible recovery and ordered fork locks.

[java-practices-03](java-practices-03/README.md) builds a small HTTP server from an empty Java
project using Claude Code. The kit supplies a finished plan, ten detailed
build/verify steps, a native orchestrator, Java/test builders, verifier,
progress log and kickoff/stop/resume prompts. Step 01 creates a fresh Git/Maven
project outside this checkout; each verified feature gets its own local commit.
The final design includes cookie sessions, concurrent handlers and an observed
load check. Start with the module README and kickoff.md. The linked slides and
portable ZIP are listed in java-practices-03/COURSE_LINKS.md.

## React browser-game practice

[java-practices-05](java-practices-05/README.md) is a planning-first exercise:
students create a reviewed plan, then build a React/JavaScript Tic-Tac-Toe game
with **player vs player** and **player vs computer** modes. The numbered folder
continues the practice series; no Java/backend service is involved. Vite serves
and builds the site, and the computer uses deterministic local game logic.
The kit supplies requirements, worked acceptance cases, coordinator/builder/
tester/verifier roles and kickoff/execute/stop/resume prompts. Students create
the React project and tests themselves in an independent workspace. Start with
the module README; no application implementation is included in the starter.

## Two tracks, same exercises

Practices 00 and 01 ship **two parallel implementations
of the same exercises** — a TypeScript track and a Java track — living side by
side in that practice's folder:

```
practice-00/
  ts/      TypeScript track   (npm, tsx)
  java/    Java track         (Gradle wrapper, JDK 21)
```

For Practice 00, pick **one** track and work it end to end. In Practice 01,
only Act 2 has a track choice: Act 1 uses the Java parser and Claude Code;
Act 3 uses the TypeScript parser in Docker. Follow [Practice 01 setup](practice-01/README.md)
for fresh working copies, an offline tool demo and the four-part report. They are deliberately the same
program written twice, so switching later costs you nothing — the exercises,
the model behaviour, and the lessons are identical either way.

Each practice folder is otherwise self-contained: its own dependency
manifests, its own scripts, its own `README.md`. You can work on one without
touching the others.

---

## Getting started

For a free local model backend, follow [local-models/README.md](local-models/README.md). It includes Ollama installation, model download/startup, a reusable loopback adapter, mock protocol tests and an actual inference probe. Run Practice 03 against that backend with `npm run verify:practice-03` from `local-models/`. Model probes and full architecture verification are reported separately.

```bash
git clone https://github.com/sasau/algebra_ai_agents
cd algebra_ai_agents/practice-00
cp .env.example .env        # then put your key in .env — see below
```

Then pick a track:

```bash
# TypeScript
cd ts && npm install && npm run check

# Java (no install step — the Gradle wrapper provisions itself)
cd java && ./gradlew checkSetup
```

Practice 02 is TypeScript only and needs Node 22.12+, Claude Code, and Docker/Compose. Its core lab needs no API key. Start with [practice-02/README.md](practice-02/README.md); complete four safe TODOs and submit independently checked findings.

Practice 03 is TypeScript only with three architecture TODOs. Its required offline checks need Node 22.12+ and no API key. Start with [practice-03/README.md](practice-03/README.md); [SETUP.md](practice-03/SETUP.md) covers startup and [LOCAL.md](practice-03/LOCAL.md) records actual Ollama inference separately from deterministic fixtures. Cloud integration is explicit and bounded.

Follow `practice-00/README.md` for the full walkthrough — prerequisites,
the three-act structure, the exercise table, and troubleshooting for both
tracks.

---

## The shared `.env`

For the API exercises in Practices 00 and 01, there is **one** key file per practice, at the practice's root (e.g.
`practice-00/.env`), read by *both* tracks — it is not duplicated into `ts/`
or `java/`. Copy it from the adjacent `.env.example` and put your real key in
it. An `ANTHROPIC_API_KEY` already exported in your shell takes precedence
over the file, so CI or a shared machine can override it without editing
anything.

---

## The one rule: never commit your API key

Your `ANTHROPIC_API_KEY` is a password. It goes in `.env`, which is listed in
`.gitignore` and must stay that way.

- `.env` — your real key, never committed
- `.env.example` — the *shape* of the file, with a placeholder, committed
- never a key pasted into a source file, a commit, a screenshot, or a chat message

If you ever commit a key by accident, **revoke it immediately** in the
Anthropic Console and issue a new one. Deleting the commit is not enough — it
stays in the git history and in anyone's clone.

---

## Requirements

Common to both tracks:

| Tool | Version | Check with |
|---|---|---|
| git | any recent | `git --version` |
| An Anthropic API key | — | the practice's `checkSetup`/`check` script |

Track-specific:

| Track | Needs | Check with |
|---|---|---|
| TypeScript | Node.js 20 LTS or newer | `node -v` |
| Java | JDK 21 — nothing else, the wrapper does the rest | `java -version` |

Practice 02 pins its own dependencies and PostgreSQL image. `npm run db:up` generates disposable local credentials in its ignored `.env.local`; do not commit that file.

Everything runs locally. Nothing in this repo deploys, tunnels, or publishes.
