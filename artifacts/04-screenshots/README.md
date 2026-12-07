# 4. Screenshots: Copilot pipeline run SCRUM-1 and human approval

These are real screenshots of the VS Code Copilot Chat during the `/run-pipeline SCRUM-1` run on 2 Nov 2026 (local time on the taskbar: 11:40 to 12:15). They were captured at the time by Chetna; nothing was staged for this file.

**Boxes:** red = a human decision or approval gate. Yellow = Copilot's result or confirmation.

**Scope, read this first:**
- This run used the framework layout from before `chore/framework-cleanup` (branch `feature/automated-doc-sync-mvp`, pull request #1). The cleaned framework (prompt variables, two hook files, output by Jira ID) has not been run live yet.
- The log of the same run is in `artifacts/run-evidence-SCRUM-1-approvals.md`. It lists every stage approval with its time, and separates the 5 permission prompts approved by a human from the 97 approved automatically by the VS Code policy.
- Screenshots exist only for the intake, architecture and publish-planning gates. The approvals for design review, implementation plan, build, review and verify are recorded in the log (11:55 to 12:05), without screenshots.

## Approval map

| ID | File | Stage | Approval type | Who approved | Time |
|---|---|---|---|---|---|
| 1 | `01-intake-clarification-questions-highlighted.png` | Intake | Clarification questions | Chetna (answers) | 11:40 |
| 2 | `02-intake-ac8-test-count-choice-highlighted.png` | Intake | Choice: exactly 40 tests or all pass | Chetna | 11:41 |
| 3 | `03-intake-approved-and-proceed-highlighted.png` | Intake | "Pipeline decision": Approve intake and proceed | Chetna | 11:43 |
| 4 | `04-requested-changes-prompt-highlighted.png` | Intake | Request changes (blank = none) | Chetna | 11:47 |
| 5 | `05-intake-approval-gate-highlighted.png` | Intake artifact | Approve and proceed to Doc Sync / Request changes / Stop | Chetna | 11:48 |
| 6 | `06-architecture-approval-gate-highlighted.png` | Doc Sync architecture | Approve and proceed / Request changes / Stop | Chetna | 11:51 |
| 7 | `07-publish-planning-approved-pipeline-complete-highlighted.png` | Publish planning | Typed "approved" | Chetna | 12:14 |

## Screenshots

### 1. `01-intake-clarification-questions-highlighted.png`
- **Step:** `/run-pipeline SCRUM-1` has started. The intake agent stops and waits (status "Waiting for your response").
- **Approval type:** questions the human must answer before the intake can be finalized (expected behavior, AC-8 test count, scope).
- **Who approved:** Chetna, by answering (the answer is not yet visible here; see screenshots 2 and 3).
- **Boxed:** red: the question card ("Invalid or missing paths", question 1 of 4).
- **Proves:** the pipeline does not continue on its own. It stops and asks.

### 2. `02-intake-ac8-test-count-choice-highlighted.png`
- **Step:** intake, second clarification.
- **Approval type:** a choice between "Exactly 40 tests is required" and "All tests pass; exact count is not required".
- **Who approved:** Chetna (option 1 selected).
- **Boxed:** red: the question card with the options.
- **Proves:** a human decision shapes the requirement.

### 3. `03-intake-approved-and-proceed-highlighted.png`
- **Step:** intake finished.
- **Approval type:** "Pipeline decision", answered "Approve intake and proceed".
- **Who approved:** Chetna.
- **Boxed:** red: the answered question. Yellow: Copilot's reply that intake is approved and that it will continue to the next human approval gate with no Jira, GitHub or other external writes.
- **Proves:** the human approval is recorded in the chat, and no external write happened at this point.

### 4. `04-requested-changes-prompt-highlighted.png`
- **Step:** after intake, the second question of the approval.
- **Approval type:** "Requested changes": leave blank, or say what to revise (question 2 of 2).
- **Who approved:** Chetna (reviewing).
- **Boxed:** red: the "Requested changes" card with Submit.
- **Proves:** a human can ask for changes at the gate, not only approve.

### 5. `05-intake-approval-gate-highlighted.png`
- **Step:** the intake artifact `docs/requirements.md` is ready.
- **Approval type:** "Intake approval": Approve and proceed to Doc Sync, Request changes, or Stop pipeline.
- **Who approved:** Chetna (option 1 selected).
- **Boxed:** red: the approval card.
- **Proves:** the pipeline stops after the stage and gives three choices before the next stage.

### 6. `06-architecture-approval-gate-highlighted.png`
- **Step:** Doc Sync produced `docs/architecture.md`.
- **Approval type:** "Architecture approval": Approve and proceed, Request changes, or Stop pipeline.
- **Who approved:** Chetna. The log shows "User approved docs/architecture.md" at 11:53.
- **Boxed:** red: the approval card.
- **Proves:** the same gate repeats for the next stage.

### 7. `07-publish-planning-approved-pipeline-complete-highlighted.png`
- **Step:** publish planning, the last gate. The local artifacts (PR description and changelog) are ready.
- **Approval type:** the human types "approved" (12:14). Earlier the prompt offered "Approve local artifacts", "Request changes" and "Stop pipeline".
- **Who approved:** Chetna.
- **Boxed:** red: the typed "approved" message. Yellow: Copilot's closing statement: "No PR, Jira, Confluence, GitHub, or commit action was performed."
- **Proves:** the run finished only after the final approval, and external actions were held back until later, separate approvals.

## Not captured here
- Screenshots of the approvals for design review, implementation plan, build, review and verify (see the log for times).
- The later commit, push, PR update and Jira updates. Those were separate human requests (see the log). The 5 human-approved permission prompts are one early shell read, one file edit and three Jira writes (transition, comment, edit).
- A live run of the cleaned framework.
- A terminal screenshot of `npm test` (`pass 40`, `fail 0`), the hooks file and the output folder screenshots from the original table.
