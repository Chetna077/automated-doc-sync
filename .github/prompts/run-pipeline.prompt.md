---
description: Runs the agentic SDLC pipeline on one Jira story, with an approval after every stage. Hands control to the conductor agent.
agent: conductor
argument-hint: "<JIRA-ID>  (blank = list the Jira backlog and ask)"
---

# /run-pipeline <JIRA-ID>

## 1. Set the variables

```
STORY         = ${input:story:story key, blank = browse the backlog}, trimmed and upper-cased   # e.g. "scrum-1 " -> SCRUM-1
PIPELINE_FILE = .github/config/pipeline.yml     # stage order and approval gate
PROFILE_FILE  = config/app-profile.yml          # commands, output_dir, jira.project_key
OUTPUT_DIR    = <output_dir from PROFILE_FILE>/<STORY>/
TOKEN_VAR     = GitHub token prompted by VS Code (".vscode/mcp.json", input github-token); never printed
```

## 2. Check the input

- `STORY` blank: list the open stories of the Jira project (key, title, status, at most 20) and ask which one to run. Stop until the human answers.
- `STORY` must match `<jira.project_key from PROFILE_FILE>-<number>`. If it does not, show the expected format and stop.

## 3. Preflight (all must pass, otherwise stop and list every failure)

- `PIPELINE_FILE` and `PROFILE_FILE` exist, and `PROFILE_FILE` has `jira.project_key` and `output_dir`.
- The Atlassian (Jira) MCP server is active and the GitHub token was given.

## 4. Launch

Launch the `conductor` agent with `STORY`, `PIPELINE_FILE`, `PROFILE_FILE` and `OUTPUT_DIR`. It runs every stage in `PIPELINE_FILE` for `STORY`, in order, writes each document to `OUTPUT_DIR`, and stops for the human's approval after each stage. A failed stage stops the run; no stage is skipped silently.

## 5. Finish

When the last stage is approved, print a summary table: stage, output file, human decision.

## Example

| You type | STORY | OUTPUT_DIR |
|---|---|---|
| `/run-pipeline SCRUM-1` | `SCRUM-1` | `output/SCRUM-1/` |
| `/run-pipeline scrum-1` | `SCRUM-1` | `output/SCRUM-1/` |
| `copilot --agent=conductor --prompt "Run the pipeline. STORY=SCRUM-1"` (command line) | `SCRUM-1` | `output/SCRUM-1/` |
| `/run-pipeline` | blank | lists open stories and asks |
| `/run-pipeline ABC-5` (wrong project) | invalid | stops with the expected format |
