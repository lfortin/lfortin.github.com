<p align="center">
  <img src="https://github.com/lfortin/skills/blob/main/skills/soddy/images/logo.jpg?raw=true" alt="soddy" width="520">
</p>

# soddy

Soddy is an installable agent skill for spec-driven, test-first development of a whole project or a single component. It locks scope, stack, tooling, and file paths before anything is built, writes a Markdown spec, turns every requirement into a failing test, and then implements only what that spec requires.

The name evokes SDD and sod houses: anchor the ground, then build upward. A standard run uses the same four steps for a new project or for one module, function, UI element, route, service, or CLI command. Onboarding an existing codebase is a separate run: a baseline spec and characterization tests, with no production edits.

Version 0.10.2. Released under the [MIT License](https://opensource.org/license/mit).

## Getting started

Install soddy into your project with the [Skills CLI](https://github.com/vercel-labs/skills). Node.js 22.20 or later is required.

```bash
npx skills add lfortin/skills --skill soddy
```

The CLI asks which agents to install for. Add `-g` to install soddy for every project on your machine:

```bash
npx skills add lfortin/skills --skill soddy -g
```

Pin a tag or commit hash when adding the skill if you want stricter change control.

## What you get

- A Markdown spec: `SPEC.md` for a whole project, or `docs/<target>-spec.md` for one component, unless you lock another path. `<target>` is slugged per [CATALOG.md](https://github.com/lfortin/skills/blob/main/skills/soddy/CATALOG.md) (for example, `isLeapYear` becomes `is-leap-year`). The spec records scope, non-goals, locked stack and tooling, numbered acceptance criteria and edge cases, test mapping, and any assumptions.
- Tests in the project's test library, with each assertion mapped to an acceptance criterion or an edge case.
- The smallest implementation that makes those tests pass, along with the project's linters and typecheckers.

`soddy grid` writes `docs/spec-grid.html` from the spec or specs. It does not change the spec, the tests, or the code.

## How to use it

Mention `soddy`, SDD, or spec-driven development, ask for spec-first or test-first development with a written spec, or ask to onboard an existing project or component with `soddy init`.

Examples:

```text
Use soddy to add a CLI command that prints the repo's current version.

Soddy this: a small TypeScript function that parses a duration string into milliseconds.

Spec-driven development for a new project: a local HTTP server that serves a folder of static files.
```

Once soddy starts, it stays active until you ask to leave. Saying you are unsure, asking for a spike, or pausing does not exit the workflow. When a run finishes, soddy posts a short report and sits idle at `Done`. If the code cannot be executed, expected failures or passes are labeled unverified.

### 1. Intake

The agent reads your prompt and the repo first, and does not ask again about choices it can already see. It then asks one question at a time, skipping anything already known:

1. Scope for this run.
2. Tech stack and runtime.
3. Test library and tooling: runner, assertion style, linter, and typechecker.
4. Where the spec and the tests should live.
5. Only a detail required to write a concrete test assertion, and only while the question budget allows it.

The default budget is **5** questions. Change it with `soddy question` (see [Useful commands](#useful-commands)). Each question offers a recommended default. Details are in [SKILL.md](https://github.com/lfortin/skills/blob/main/skills/soddy/SKILL.md) and [references/tdd-and-escape-hatches.md](https://github.com/lfortin/skills/blob/main/skills/soddy/references/tdd-and-escape-hatches.md).

If you do not know yet, say so. The agent offers a reversible default or a short spike, records the assumption in the spec, and flags it when you confirm. Leave the workflow with `soddy quit` or `soddy exit`.

### 2. Spec freeze

The agent writes the spec and asks you to confirm it. Implementation waits until you confirm. Confirmation names up to three high-impact assumptions, if any. The spec lists scaffolding and ambient-state handling per [references/spec-template.md](https://github.com/lfortin/skills/blob/main/skills/soddy/references/spec-template.md). A change to the meaning of a criterion, an interface, a non-goal, or the locked stack must be confirmed again.

### 3. Red

Failing tests come next, mapped to each `AC-n` and edge case. The agent runs the tests and asks you to confirm that each failure is the one the spec predicts. Valid Red failures, import stubs, and listed scaffolding are in [references/tdd-and-escape-hatches.md](https://github.com/lfortin/skills/blob/main/skills/soddy/references/tdd-and-escape-hatches.md). If a test for preserved behavior fails, the agent stops and flags the broken baseline.

### 4. Green

The agent implements only what the confirmed spec requires, then runs the tests and the project's linters and typecheckers. Red stubs are replaced, and only listed scaffolding is allowed. When Green finishes, the agent posts a short report and the step becomes `Done`.

### Onboard an existing codebase

`soddy init` writes a baseline spec and characterization tests for a project that already exists. `soddy init <target>` does the same for one component. Production code stays untouched. If a relevant spec is already there, soddy asks whether to replace or merge. Full command behavior is in [CATALOG.md](https://github.com/lfortin/skills/blob/main/skills/soddy/CATALOG.md).

## Useful commands

Say the command in the chat. A command does not count as an intake question. Full behavior is in [CATALOG.md](https://github.com/lfortin/skills/blob/main/skills/soddy/CATALOG.md).

| Command | What it does |
| --- | --- |
| `soddy catalog` | Lists the available soddy commands. |
| `soddy version` | Prints the installed skill version. |
| `soddy status` | Shows the mode, current step, questions asked, question budget, and questions left. |
| `soddy init [<target>]` | Onboards an existing project or one component. Does not change production code. |
| `soddy question <n\|unlimited>` | Sets the question budget. `soddy question budget <n\|unlimited>` is the same command. |
| `soddy grid` | Writes `docs/spec-grid.html` from the spec or specs. Does not change specs, tests, or code. |
| `soddy quit` | Leaves the workflow. `soddy exit` is the same command. |
