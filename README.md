# automated-doc-sync

A small CLI that keeps a repository's technical profile documentation in
sync with its actual code. Point it at a repo and a template, and it fills
in every placeholder it can verify from the code — and marks anything it
can't verify as `Not Found` rather than guessing.

Built as a capstone exercise in running a full AI-assisted SDLC: every
phase — requirements, architecture, design review, implementation plan,
code review, and verification — has a real document under `output/<JIRA-ID>/`.

## Quick start

```
npm test
npm run sync:self
```

`npm run sync:self` runs the tool against this repo and writes
[`TECHNICAL_PROFILE.md`](TECHNICAL_PROFILE.md) — a live example of its own
output.

## Agentic SDLC pipeline (GitHub Copilot)

One command, `/run-pipeline <JIRA-ID>`, runs seven agents on a Jira story. A human approves after every stage. Everything the run produces is stored by Jira ID, in stage order, in `output/<JIRA-ID>/`.

<!-- agentic-pipeline -->
```mermaid
flowchart LR
  P[/run-pipeline SCRUM-n/] --> C{{conductor}}
  C --> I[intake<br/>Jira / Confluence / Word]
  I --> D[doc-sync<br/>architecture, design review, plan]
  D --> B[build<br/>code + tests]
  B --> R[review<br/>7-area checklist]
  R --> V[verify<br/>npm test + output check]
  V --> U[publish<br/>PR + Jira + Confluence]
  U --> X[report<br/>execution report]
  H((Human approval)) -.-> I & D & B & R & V & U & X
```

### Prerequisites

* VS Code with GitHub Copilot Chat (agent mode), Node.js 18+, Git.
* GitHub token: a Personal Access Token (an authorization key, repo scope). VS Code asks for it when the GitHub MCP server starts. It is never written to a file.
* Atlassian: sign in through the Atlassian MCP when asked. No key is stored.

### Running

| Where | Command |
|---|---|
| Copilot Chat | `/run-pipeline SCRUM-1` |
| Command line (no chat window) | `copilot --agent=conductor --prompt "Run the pipeline. STORY=SCRUM-1"` (needs the Copilot CLI; not yet run live) |
| Backlog (no key) | `/run-pipeline` lists the Jira backlog and asks which story to run |
| Create a story from variables | `/create-story` (Copilot asks for summary, description, acceptance criteria, parent); the human approves before Jira is written |
| Unit tests | `npm test` |
| Effective configuration | `npm run config` |
| Quality gate | `npm run verify` |

The prompt sets its variables first (`STORY`, `PIPELINE_FILE`, `PROFILE_FILE`, `OUTPUT_DIR`, `TOKEN_VAR`), checks the Jira ID, runs a preflight, then launches `conductor`. `/run-pipeline SCRUM-1` gives `STORY=SCRUM-1` and `OUTPUT_DIR=output/SCRUM-1/`. The command-line form passes `STORY` in the prompt; the conductor then reads `pipeline.yml` and `app-profile.yml` itself, so the result is the same.

### Configuration

Nothing is hard-coded in the prompt or the agents. Each value has one home:

| What | Where |
|---|---|
| Stage order and the approval gate | `.github/config/pipeline.yml` |
| App facts, commands, folders, authorization notes | `config/app-profile.yml` |
| Token limits (greater than, less than, matches, ask) | `.github/config/token-policy.json` |
| Model, tools, instructions, output document, template of one agent | the header of `.github/agents/<stage>.agent.md` |
| MCP servers | `.vscode/mcp.json` |

Override switches: `TOKEN_SAVER=off`, `TOKEN_SAVER_LOG=off`, `TOKEN_POLICY_FILE=<other policy file>`.

**See the effective values:** `npm run config` prints the stage order with each agent's model, tools and output, the commands, the folders, the MCP servers (never a key) and every token rule.

### Output (by Jira ID)

| Output | Path |
|---|---|
| Jira story as read | `output/<JIRA-ID>/00-jira-story.md` |
| One document per stage | `output/<JIRA-ID>/01-requirements.md` ... `07-pr-description.md` |
| Execution report (index, models, tools, human decisions, token table) | `output/<JIRA-ID>/08-execution-report.md` |
| Raw hook logs | `.github/logs/token-usage.log`, `token-events.log` (git-ignored) |

### Hooks (only two)

| Hook | File | What it does |
|---|---|---|
| Before (`preToolUse`) | `.github/hooks/before-hook.js` | Declines a commit with a secret in it; applies the `before` token rules (decline, or ask the human first for Jira writes, commit, push, pull request, delete) |
| After (`postToolUse`) | `.github/hooks/after-hook.js` | Validates the hook input, logs tokens, applies the `after` rules (`done_*` record the risky operation that ran), warns when `src/` is newer than `output/*.md`. Copilot lets an after hook only warn |

### Project structure

```
.github/
  agents/        conductor + intake, doc-sync, build, review, verify, publish, report + story (runs before the stages) (header: model, tools, output; body: workflow only)
  skills/        5 reusable checklists
  instructions/  always-on and file-scoped rules (Copilot native)
  prompts/       run-pipeline (variables: STORY, PIPELINE_FILE, PROFILE_FILE, OUTPUT_DIR, TOKEN_VAR)
  config/        pipeline.yml, token-policy.json
  hooks/         hooks.json, before-hook.js, after-hook.js
  tools/         token-policy.js, token-table.js, skills-check.sh  (helpers, not hooks)
  logs/          token-usage.log, token-events.log (written by the hooks, git-ignored)
  templates/     one output template per document
  workflows/     ci.yml
.vscode/mcp.json atlassian, github
config/          app-profile.yml
output/          one folder per Jira ID: all documents of a run
artifacts/       project evidence: definition, agents, workflow, screenshots, links, history
scripts/         effective-config.js, check-doc-counts.js
```

### CI

`.github/workflows/ci.yml` runs `npm test`, the hook tests (`node --test test/hooks/*.test.js`), `skills-check.sh` and the documented test-count check.

### Quality gates

```bash
npm run verify     # skills-check (every skill and agent header is complete) + test count in the verification report is current
```

Workflow diagram, hooks and risky operations: `artifacts/03-workflow.md` and `artifacts/07-other-evidence.md`. Traceability: `artifacts/history/trace-log.md`.

## Usage

```
node src/index.js <repoPath> <templatePath> <outputPath> [--json]
```

- `repoPath` — a local path to the repository to scan.
- `templatePath` — a Markdown file containing `{{Placeholder}}` tokens (see
  [`templates/technical-app-manifest.md`](templates/technical-app-manifest.md)
  for the one this project ships with).
- `outputPath` — where to write the rendered document.
- `--json` — print a JSON sync result to stdout instead of the plain-text summary. The output file remains Markdown. Success results contain `status`, `outputPath`, `fields` (`found` and `total`), and the rendered `document`; errors contain `status` and `message` and exit non-zero. The flag can appear anywhere among the arguments.

## How it decides what's real

The scanner only reads `package.json`, `README.md`, and a short list of
known entry-point filenames — nothing is inferred from file names, folder
conventions, or guesswork. If a placeholder has no matching fact, the
output says `Not Found`, in the document, not silently or as a warning
buried in a log. See [`output/SCRUM-1/01-requirements.md`](output/SCRUM-1/01-requirements.md) for why
that rule exists and [`output/SCRUM-1/02-architecture.md`](output/SCRUM-1/02-architecture.md) for how
the four modules split the work.

## Project layout

```
src/              templateEngine.js, scanner.js, factMapper.js, index.js
templates/        the placeholder-driven Markdown template
test/             unit + CLI + integration tests, plus fixtures/
output/           one folder per Jira ID, one document per SDLC phase
```

## Deliverable → SDLC phase map

| Phase | Document (run SCRUM-1) |
|---|---|
| Requirements | [01-requirements.md](output/SCRUM-1/01-requirements.md) |
| Architecture | [02-architecture.md](output/SCRUM-1/02-architecture.md) |
| Design Review | [03-design-review.md](output/SCRUM-1/03-design-review.md) |
| Implementation Plan | [04-impl-plan.md](output/SCRUM-1/04-impl-plan.md) |
| Implementation | `src/`, `templates/` |
| Code Review | [05-code-review.md](output/SCRUM-1/05-code-review.md) |
| Verify | [06-verification-report.md](output/SCRUM-1/06-verification-report.md) |
| PR | [07-pr-description.md](output/SCRUM-1/07-pr-description.md); opened against `main` |
| Demo walkthrough | [artifacts/history/demo-flow.md](artifacts/history/demo-flow.md) |
