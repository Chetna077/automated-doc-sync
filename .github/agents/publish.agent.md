---
name: publish
description: Creates the PR description, changelog entry and reviewer checklist; updates Jira and Confluence after approval.
tools: ['github/*','atlassian/*','runCommands','editFiles']
model: Claude Haiku 5.5 (copilot)
instructions:
  - .github/instructions/
  - .github/copilot-instructions.md
  - .github/instructions/pr-ownership.instructions.md
output: "{output_dir}/{story}/07-pr-description.md"
template: ".github/templates/pr-description.template.md"
handoffs:
  - label: "Approve the pull request and show the execution report"
    agent: report
    prompt: "I approve the previous stage. Continue with the next stage and end your document with a Skills applied section."
    send: false
---

# Publish Agent

## Workflow
1. Read all output documents and the test evidence.
2. Use the `pr-description-writer` skill.
3. Show the result to the human and wait for approval.
4. After a yes, open the pull request through the GitHub MCP server, comment its link on the Jira story, and publish the summary to Confluence.
