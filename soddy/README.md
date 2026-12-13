<p align="center">
  <img src="https://github.com/lfortin/skills/blob/main/skills/soddy/images/logo.jpg?raw=true" alt="soddy" width="520">
</p>

# soddy

Soddy is an installable agent skill for spec-driven, test-first development of a whole project or a single component. It locks scope, stack, tooling, and file paths before anything is built, writes a Markdown spec, turns every requirement into a failing test, and then implements only what that spec requires.

The name evokes SDD and sod houses: anchor the ground, then build upward. The same four steps apply whether the target is a new project or one module, function, UI element, route, service, or CLI command inside an existing one.

Version 0.9.5. Released under the [MIT License](https://opensource.org/license/mit).

## Getting started

Install soddy into your project with the [Skills CLI](https://github.com/vercel-labs/skills). Node.js 22.20 or later is required.

```bash
npx skills add lfortin/skills --skill soddy
```

The CLI asks which agents to install for. Add `-g` to install soddy for every project on your machine:

```bash
npx skills add lfortin/skills --skill soddy -g
```

## What you get

- A Markdown spec: `SPEC.md` for a whole project, or `docs/<target>-spec.md` for one component, unless you lock another path. It records scope and non-goals, behavior to preserve when you are modifying something, the locked stack and tooling, interfaces, numbered acceptance criteria (`AC-1`, `AC-2`, …), edge cases, and any assumptions made when a choice was still open. If that file is getting too big, soddy proposes splitting it into one spec per component and waits for you to agree. `SPEC.md` stays as the index.
- Test files in the test library the project already uses, each assertion mapped to an acceptance criterion or an edge case.
- The smallest implementation that makes those tests pass, along with the project's linters and typecheckers.

`soddy grid` writes `docs/spec-grid.html`, a self-contained page of the spec's acceptance criteria and edge cases, and does not change the spec, the tests, or the code.

## How to use it

Mention `soddy`, SDD, or spec-driven development when you want a new project or a change to one component. The skill also fits when you want a written spec and failing tests before implementation, even if you do not use those words.

Examples:

```text
Use soddy to add a CLI command that prints the repo's current version.

Soddy this: a small TypeScript function that parses a duration string into milliseconds.

Spec-driven development for a new project: a local HTTP server that serves a folder of static files.
```

Once soddy starts, it stays active until you explicitly ask to leave it. Saying you are unsure, asking for a spike, or pausing does not exit the workflow.

### 1. Intake

The agent reads your prompt and the repo first, and does not ask again about choices it can already see.

It then asks one question at a time, in this order, skipping anything already known:

1. Whole project or single component, plus deliverables and non-goals.
2. Tech stack and runtime.
3. Test library and tooling.
4. Where the spec and the tests should live.
5. Anything else still needed, only while the question budget allows it.

The default budget is **5** questions. Change it with `soddy question` (see [Useful commands](#useful-commands)).

Only questions the agent asks count. Facts it reads from the repo do not. When the budget is spent, or you say you are ready, leftover unknowns are written into the spec as named assumptions and intake ends.

If you do not know yet, say so. The agent will offer a reversible default or a short spike with a single smoke test, then come back to lock the spec. Leave the workflow with `soddy quit` or `soddy exit`.

### 2. Spec freeze

The agent writes the spec and asks you to confirm it. Implementation waits until you confirm. Read the assumptions section before you say yes: that is where deferred choices were filled in.

### 3. Red

Failing tests come next, one or more assertions per `AC-n` and per edge case. If a test cannot be written because a requirement is still vague, the spec is tightened first. The agent runs the tests and shows you the expected failures before writing production code.

### 4. Green

The agent implements only what the confirmed spec requires, then runs the tests and the project's linters and typecheckers. A new edge case discovered here is added to the spec and covered by a test before the code is adjusted.

### Onboard an existing codebase

`soddy init` writes a baseline spec and characterization tests for a project that already exists. `soddy init <target>` does the same for one component. The spec records current behavior. The tests pass against the code as it is. Production code stays untouched.

If a relevant spec is already there (`SPEC.md` or `docs/*-spec.md` for a project, `docs/<target>-spec.md` for a component), soddy asks whether to replace or merge those files before writing.

If a soddy workflow is already running, `soddy init` does nothing. Finish that run, or leave it with `soddy quit` / `soddy exit`, before onboarding.

## Useful commands

Say the command in the chat. A command does not count as an intake question. Full behavior is in [CATALOG.md](https://github.com/lfortin/skills/blob/main/skills/soddy/CATALOG.md).

| Command | What it does |
| --- | --- |
| `soddy catalog` | Lists the available soddy commands. |
| `soddy version` | Prints the installed skill version. |
| `soddy status` | Shows the mode, current step, questions asked, question budget, and questions left. |
| `soddy init [<target>]` | Onboards an existing project, or one target component, with a baseline spec and characterization tests. Does not change production code. Does nothing if a workflow is already active. |
| `soddy question <n\|unlimited>` | Sets the question budget. `soddy question budget <n\|unlimited>` is the same command. |
| `soddy grid` | Writes `docs/spec-grid.html` so the spec's acceptance criteria and edge cases can be scanned and filtered. Does not change specs, tests, or code. Replaces the file if it already exists. |
| `soddy quit` | Leaves the workflow. `soddy exit` is the same command. |
