# Copilot run SCRUM-1: human approvals recorded in the session log

Source: the VS Code Copilot session log of the SCRUM-1 `/run-pipeline` run on 2 Nov 2026 (branch `feature/automated-doc-sync-mvp`, pull request #1). Times are local (IST). Only short, non-sensitive fields are copied here; no commands, tokens or file contents.

**Important:** this run used the framework layout from before `chore/framework-cleanup`. The cleaned framework has not been run live yet.

## 1. Stage approvals typed or chosen in the chat

| Time (IST) | What the human approved |
|---|---|
| 11:43 | User has approved intake and proceeding |
| 11:49 | User approved the intake artifact and explicitly approved proceeding to Doc Sync |
| 11:53 | User approved docs/architecture.md |
| 11:55 | User approved docs/design-review.md |
| 11:56 | User approved docs/impl-plan.md |
| 12:01 | User approved Build and explicitly authorizes proceeding to Review |
| 12:03 | User approved Review and explicitly authorizes proceeding to Verify |
| 12:05 | User approved Verify and explicitly authorizes proceeding to Publish planning only |
| 12:14 | approved |
| 12:14 | User approved the local publish-planning artifacts (docs/pr-description.md and CHANGELOG.md) |

## 2. Permission prompts

- Total permission decisions logged: 102, all approved.
- Approved by a human response: **5**.
- Approved automatically by the VS Code policy (not a human click): **97**. These are not counted as human approvals.

Human-approved permission prompts:

| Time (IST) | Kind | Tool or action |
|---|---|---|
| 11:32 | shell | Read repository instructions and app profile |
| 16:32 | write | Update file |
| 18:28 | mcp | atlassian-transitionJiraIssue |
| 18:29 | mcp | atlassian-addOrEditJiraIssueComment |
| 21:41 | mcp | atlassian-editJiraIssue |
