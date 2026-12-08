---
name: report
description: Report writer. Writes the execution report, the index of the run folder, and shows it at the end.
tools: ['codebase','editFiles','runCommands']
model: Claude Haiku 5.5 (copilot)
instructions:
  - .github/instructions/
  - .github/copilot-instructions.md
output: "{output_dir}/{story}/08-execution-report.md"
template: ".github/templates/execution-report.template.md"
---

# Report Agent

## Workflow
1. Read the stage order from the pipeline file and, for each agent in it, the output document its header names, in `{output_dir}/{story}/`.
2. Run `FROM_DATE=<today> node .github/tools/token-table.js .github/logs/token-usage.log -` and keep the table it prints.
3. Write the execution report from the template as the index of the folder: the references (Jira, parent, repository, branch, commit, pull request, Confluence; each from a real source or `Not Found`), the steps table, the real test and build results copied from `06-verification-report.md`, the token table, and the open items as counts only (never copy the findings).
4. Show the finished report and the folder path, then ask the human: Approve, change, or stop?
