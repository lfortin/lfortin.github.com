<p align="center">
  <img src="https://github.com/lfortin/skills/blob/main/skills/soddy/images/logo.jpg?raw=true" alt="soddy" width="520">
</p>

# soddy

Soddy is an installable agent skill for spec-driven, test-first development of a whole project or a single component. It locks scope, stack, tooling, and file paths before anything is built, writes a Markdown spec, turns every requirement into a failing test, and then implements only what that spec requires.

The name evokes SDD and sod houses: anchor the ground, then build upward. A standard run uses the same four steps for a new project or for one module, function, UI element, route, service, or CLI command, then posts a short report and sits idle. Onboarding an existing codebase is a separate run: a baseline spec and characterization tests, and no production edits.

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

You can inspect the skill files directly in the `lfortin/skills` repository before installing. For stricter change control, pin a specific tag or commit hash when adding the skill.

## What you get

- A Markdown spec: `SPEC.md` for a whole project, or `docs/<target>-spec.md` for one component, unless you lock another path. `<target>` is slugged per [CATALOG.md](CATALOG.md), including camelCase and PascalCase splitting (for example, `isLeapYear` becomes `is-leap-year`). It records scope and non-goals, behavior to preserve when you are modifying something, the locked stack and tooling, interfaces, numbered acceptance criteria (`AC-1`, `AC-2`, …) and edge cases (`EC-1`, …), a test-mapping line for each id and file, and any assumptions made when a choice was still open. On a modification, each criterion is tagged new, changed, or preserved. A tag and a constraint share one parenthesized group, tag first (`(new; constrains AC-1)`). Tags are not used on a `soddy init` baseline, including criteria added in a merge. Ids belong to that file: numbering continues from the highest existing id and a retired id is never reused. A new project or component records "New. No existing behavior." If that file is getting too big, soddy proposes splitting it into one spec per component and waits for you to agree. `SPEC.md` stays as the index, and each component spec keeps its own ids and test mapping.
- Test files in the test library the project already uses, each assertion mapped to an acceptance criterion or an edge case. A test cites the bare id (`AC-1`). The spec's Test mapping says which file covers it. One id in several files repeats that id on another line. That mapping is what counts for coverage. The declared test path is only the default place for new tests.
- The smallest implementation that makes those tests pass, along with the project's linters and typecheckers. If you tell soddy to skip tests or depart from the workflow, it complies and records that under Assumptions. Skipped ids are listed as uncovered in the final report.

`soddy grid` writes `docs/spec-grid.html` from the spec or specs, and does not change the spec, the tests, or the code. A row is covered when a Test mapping line names the test file and a test cites that id. The page does not check test-run results. If it skips a spec file, it says so.

## How to use it

Mention `soddy`, SDD, or spec-driven development, ask for spec-first or test-first development with a written spec, or ask to onboard an existing project or component with `soddy init`.

Examples:

```text
Use soddy to add a CLI command that prints the repo's current version.

Soddy this: a small TypeScript function that parses a duration string into milliseconds.

Spec-driven development for a new project: a local HTTP server that serves a folder of static files.
```

Once soddy starts, it stays active until you explicitly ask to leave it. Saying you are unsure, asking for a spike, or pausing does not exit the workflow. An unrelated question during a run is answered without moving the step. When a run finishes, soddy posts a short report and sits idle at `Done`. A request to change the component that was just built amends that spec and returns to spec freeze, in the same mode. A request about a different component or project starts a fresh run at intake. `soddy init` at `Done` always starts a new onboarding run. If the code cannot be executed in the environment, an expected failure or pass in Red, Green, or Baseline Green is labeled unverified, and the final report says so.

### 1. Intake

The agent reads your prompt and the repo first, and does not ask again about choices it can already see.

It then asks one question at a time, in this order, skipping anything already known:

1. Scope for this run.
   - New project or new component: whole project or single component, plus deliverables and non-goals.
   - Modifying existing code, or `soddy init`: behavior that must be preserved, the intended change or baseline scope, and non-goals.
2. Tech stack and runtime.
3. Test library and tooling: runner, assertion style, linter, and typechecker.
4. Where the spec and the tests should live. The locked runner, assertion style, and project conventions set those path defaults.
5. Only a detail required to write a concrete, unambiguous test assertion, and only while the question budget allows it. A soft preference or an open design question is recorded as a named, reversible assumption instead.

For a single function, route, CLI command, or similar public boundary, the agent may ask about the public interface or signature earlier when that answer is needed to write a concrete acceptance criterion. Still one question, still inside the budget.

The default budget is **5** questions. Change it with `soddy question` (see [Useful commands](#useful-commands)). `0`, a negative number, a non-integer, or a missing argument leaves the budget unchanged. Lowering the budget during intake ends the questions and moves on to the spec. You still confirm that spec.

Only an intake question about something the agent could not already read counts. Confirming the spec, confirming the Red results, the required replace-or-merge question in `soddy init`, a Step 3 clarification that tightens the spec, and soddy commands do not count. Facts read from the repo do not count either. When the budget is spent, or you say you are ready, leftover unknowns are written into the spec as named assumptions and intake ends. Recommended default options and multi-item answers are in [SKILL.md](SKILL.md). Scope-redirect question counting is in [references/tdd-and-escape-hatches.md](references/tdd-and-escape-hatches.md).

If you do not know yet, say so. The agent will offer a reversible default or a short spike with a single smoke test. The spike ends when the unknown is answered or after one attempt, whichever comes first, and otherwise falls back to that default. The assumption is written in the spec and flagged again when you confirm it. Leave the workflow with `soddy quit` or `soddy exit`. Quitting from `Done` is the same as quitting mid-run.

### 2. Spec freeze

The agent writes the spec and asks you to confirm it. Implementation waits until you confirm. A standard run stops for you twice before implementation: this spec freeze, then the Red results. Green is not a confirmation stop. Read the assumptions section before you say yes: that is where deferred choices were filled in. Confirmation names up to three high-impact assumptions, if any. The spec lists scaffolding and ambient-state handling per [references/spec-template.md](references/spec-template.md). A wording-only clarification is shown to you and does not need another confirmation. A change to the meaning of an acceptance criterion or edge case, an interface or contract, a non-goal, or the locked stack must be confirmed again before the agent continues. Adding a new acceptance criterion or edge case counts as that kind of change.

### 3. Red

Failing tests come next, one or more assertions per `AC-n` and per edge case. If a test cannot be written because a requirement is still vague, the spec is tightened first. The agent runs the tests and asks you to confirm that each failure is the one the spec predicts before writing production code. That confirmation is skipped only if you already said to continue through red and green. Valid Red failures, import stubs, and listed scaffolding are in [references/tdd-and-escape-hatches.md](references/tdd-and-escape-hatches.md). If a test for behavior the spec preserves fails, the agent stops and flags the broken baseline.

### 4. Green

The agent implements only what the confirmed spec requires, then runs the tests and the project's linters and typecheckers. Red stubs are replaced, and only listed scaffolding is allowed. A new edge case discovered here is added to the spec and covered by a test before the code is adjusted. A change to what a criterion means is confirmed again first.

When Green finishes, the agent posts a short report: tests run, the `AC` and `EC` ids covered, open assumptions, anything skipped, ids left uncovered because tests were skipped, and whether any result is unverified. The step becomes `Done`. The workflow stays active but idle.

### Onboard an existing codebase

`soddy init` writes a baseline spec and characterization tests for a project that already exists. `soddy init <target>` does the same for one component. `<target>` is slugged, and a route or path with slashes is slugged the same way unless intake locks another path. The spec records current behavior. The tests pass against the code as it is. Production code stays untouched. There is no Red step and no implementation step. When the tests pass, soddy posts the same final report and sits idle at `Done`.

If a relevant spec is already there (`SPEC.md` or `docs/*-spec.md` for a project, `docs/<target>-spec.md` for a component), soddy asks whether to replace or merge those files before writing. That question is required even when the question budget is already spent, and it does not count against the budget. Replace rewrites those files. Merge keeps existing criteria and adds baseline criteria only for current behavior they do not already cover. Numbering continues from the highest existing id. An existing criterion that contradicts the code is flagged, not rewritten. Baseline criteria written by init, including those merge additions, are untagged. A test mapped onto a baseline id also needs a Test mapping line, or the grid shows that row as open.

If a soddy workflow is already in progress, `soddy init` does nothing. Finish that run, or leave it with `soddy quit` / `soddy exit`, before onboarding. If the step is already `Done`, `soddy init` starts a new onboarding run.

## Useful commands

Say the command in the chat. A command does not count as an intake question. Full behavior is in [CATALOG.md](https://github.com/lfortin/skills/blob/main/skills/soddy/CATALOG.md).

| Command | What it does |
| --- | --- |
| `soddy catalog` | Lists the available soddy commands. |
| `soddy version` | Prints the installed skill version. |
| `soddy status` | Shows the mode, current step (including `Done`), questions asked, question budget, and questions left. At `Done`, the run is idle. |
| `soddy init [<target>]` | Onboards an existing project, or one target component, with a baseline spec and characterization tests. Does not change production code. Does nothing while a run is in progress. Starts a new onboarding run when the step is `Done`. |
| `soddy question <n\|unlimited>` | Sets the question budget to a positive integer or `unlimited`. `soddy question budget <n\|unlimited>` is the same command. `0`, a negative number, a non-integer, or a missing argument leaves the budget unchanged. |
| `soddy grid` | Writes `docs/spec-grid.html` from the spec or specs so acceptance criteria and edge cases can be scanned and filtered. Does not change specs, tests, or code. Replaces the file if it already exists. Names any spec files it skipped. |
| `soddy quit` | Leaves the workflow, including from `Done`. `soddy exit` is the same command. |
