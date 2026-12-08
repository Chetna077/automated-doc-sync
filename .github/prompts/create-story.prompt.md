---
description: Creates one Jira story from variables, after the human approves. Hands control to the story agent.
agent: story
argument-hint: "summary, description, acceptance criteria, parent"
---

# /create-story

## 1. Set the variables

```
SUMMARY      = ${input:summary:one line: what the story delivers}
DESCRIPTION  = ${input:description:As a <role> I want <goal> so that <benefit>}
AC           = ${input:ac:acceptance criteria, separated by |}
PARENT       = ${input:parent:epic key such as SCRUM-1, or leave blank}
TYPE         = jira.default_issue_type from PROFILE_FILE, unless the human names another
PROFILE_FILE = config/app-profile.yml                                      # jira.project_key, jira.default_issue_type, output_dir
OUTPUT_DIR   = <output_dir from PROFILE_FILE>/<new key>/      # known only after Jira returns the key
```

## 2. Check the input

- `SUMMARY`, `DESCRIPTION` or `AC` missing: ask the human for it. Never invent a value.
- `PARENT`, when given, must match `<jira.project_key from PROFILE_FILE>-<number>`. If it does not, show the expected format and stop.

## 3. Preflight (all must pass, otherwise stop and list every failure)

- `PROFILE_FILE` exists and has `jira.project_key`, `jira.default_issue_type` and `output_dir`.
- The Atlassian (Jira) connection is active.

## 4. Launch

Launch the `story` agent with the variables above. It asks the human before it creates anything. Nothing is written to Jira without a yes.

## 5. Finish

Print the new key, its URL and the next command: `/run-pipeline <KEY>`.

## Example

| You type | Result |
|---|---|
| `/create-story, then type the four values when Copilot asks` | Shows the story, asks, then creates it and prints the key |
| ``/create-story`` with no variables | Asks for the summary, description and acceptance criteria |
| `PARENT=ABC-5` (wrong project) | Stops with the expected format |
