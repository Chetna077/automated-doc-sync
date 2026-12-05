# 2. Agents

Header: tools, model, instructions, output, handoff. Body: workflow only, ending with "Approve, change, or stop?".

| Agent | Model | Tools |
|---|---|---|
| conductor (orchestrator) | Claude Sonnet 5.5 | codebase, atlassian/* |
| intake | Claude Sonnet 5.5 | atlassian/* |
| doc-sync | Claude Opus 5.5 | editFiles, codebase |
| build | Claude Sonnet 5.5 | editFiles, runCommands, codebase |
| review | Claude Opus 5.5 | codebase, runCommands |
| verify | Claude Haiku 5.5 | runCommands, codebase |
| publish | Claude Haiku 5.5 | github/*, atlassian/*, runCommands, editFiles |
| report | Claude Haiku 5.5 | codebase, editFiles, runCommands |
| story (before the stages) | Claude Sonnet 5.5 | atlassian/*, codebase, editFiles |

The model names are not yet checked against the Copilot model picker.

**Skills (allowed-tools: read):** code-review-checklist, jira-story-readiness, not-found-policy, pr-description-writer, repo-fact-verifier.
**Sub-agents:** the conductor hands over to the next agent with a handoff button; the button is the human approval.
