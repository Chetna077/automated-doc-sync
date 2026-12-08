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

---

## Live run of the cleaned framework: `/create-story` and `/run-pipeline SCRUM-18` (7 to 8 Dec 2026, in progress)

Run on branch `chore/framework-cleanup` in VS Code Copilot Chat, Agent mode, manual permissions. Screenshots are in the order they were taken. Times are IST and come from the Copilot session log. Red = human decision or approval. Yellow = Copilot or hook result.

| # | File | What is shown | Who approved | Time (log) |
|---|---|---|---|---|
| 1 | `scrum18-01-create-story-source-choice-highlighted.png` | `/create-story` asks for the story source | Chetna (chose "New requirement") | 21:15:39 |
| 2 | `scrum18-02-create-story-requirement-text-highlighted.png` | Requirement text entered and submitted | Chetna | 21:15 |
| 3 | `scrum18-03-create-story-duplicate-check-existing-story-highlighted.png` | Duplicate check finds SCRUM-22, nothing created | Chetna approved the Jira reads | 21:20 to 21:21 |
| 4 | `scrum18-04-run-pipeline-scrum-18-started-highlighted.png` | `/run-pipeline SCRUM-18` started | Chetna (typed the command) | 21:48 |
| 5 | `scrum18-05-requirements-approved-moving-to-architecture-highlighted.png` | Requirements decision answered "Approve" | Chetna | 10:15:27 |
| 6 | `scrum18-06-architecture-approval-gate-highlighted.png` | Architecture decision card | Chetna ("Approve") | 10:16:25 |
| 7 | `scrum18-07-hook-blocked-duplicate-and-terminal-allow-prompt-highlighted.png` | Hook blocks a duplicate edit; terminal permission for the design review file | Chetna ("Allow Once") | 10:17:36 |
| 8 | `scrum18-08-design-review-approval-gate-highlighted.png` | Design review decision card | Chetna ("Approve") | 10:18:32 |
| 9 | `scrum18-09-implementation-plan-terminal-allow-prompt-highlighted.png` | Terminal permission for the implementation plan file | Chetna ("Allow Once") | 10:19:20 |
| 10 | `scrum18-10-implementation-plan-approval-gate-highlighted.png` | Implementation plan decision card | Chetna ("Approve") | 10:20:57 |
| 11 | `scrum18-11-three-gates-answered-approve-highlighted.png` | Overview of the three decisions answered "Approve" | Chetna | n/a |
| 12 | `scrum18-12-implementation-npm-test-allow-prompt-highlighted.png` | Terminal permission to run `npm test` | Chetna ("Allow Once") | 10:26:00 |
| 13 | `scrum18-13-baseline-tests-green-and-record-result-allow-prompt-highlighted.png` | Tests green; permission to record the implementation result | Chetna ("Allow Once") | 10:27:39 |
| 14 | `scrum18-14-implementation-result-approval-gate-highlighted.png` | Implementation result decision card | Chetna ("Approve") | 10:29:22 |
| 15 | `scrum18-15-code-review-terminal-allow-prompt-highlighted.png` | Terminal permission to write the code review file | Chetna ("Allow Once"), see the log at the end | n/a |
| 16 | `scrum18-16-code-review-path-error-and-corrected-write-allow-prompt-highlighted.png` | The first code review write failed (path error); Copilot asks again with a corrected command | Pending in this screenshot | n/a |
| 17 | `scrum18-17-code-review-approval-gate-highlighted.png` | Code review decision card | Chetna ("Approve"), see the log at the end | n/a |
| 18 | `scrum18-18-verify-final-npm-test-allow-prompt-highlighted.png` | Verify stage: permission to run the final `npm test` (1 of 2 pending) | Chetna ("Allow Once"), see the log at the end | n/a |
| 19 | `scrum18-19-verify-self-sync-allow-prompt-highlighted.png` | Verify stage: permission to run `npm run sync:self` | Chetna ("Allow Once"), see the log at the end | n/a |
| 20 | `scrum18-20-verification-report-allow-prompt-highlighted.png` | Permission to write the verification report | Chetna ("Allow Once"), see the log at the end | n/a |
| 21 | `scrum18-21-verification-approval-gate-highlighted.png` | Verification decision card | Chetna ("Approve"), see the log at the end | n/a |
| 22 | `scrum18-22-pr-description-allow-prompt-highlighted.png` | Publish planning: permission to write the draft PR description | Chetna ("Allow Once"), see the log at the end | n/a |
| 23 | `scrum18-23-publish-decision-gate-highlighted.png` | Publish decision: approving would open a PR and update Jira/Confluence | Chetna ("Approve publishing"), see the log at the end | n/a |
| 24 | `scrum18-24-publishing-approved-atlassian-allow-prompt-highlighted.png` | Publishing approved; permission for the Atlassian tool | Chetna ("Allow Once"), see the log at the end | n/a |
| 25 | `scrum18-25-destructive-command-human-approval-highlighted.png` | The hook asks for human approval before a file-delete command | Pending in this screenshot | n/a |

### One-line description of each screenshot

**1. scrum18-01**
- `/create-story` stops and asks "What story should I create or update?" with the options New requirement, Existing Jira story, or custom answer.
- Red: the "Story source" card. Yellow: the `jira-story-readiness` skill was read, and one helper step shows Failed while the command continues.

**2. scrum18-02**
- The human types the requirement (summary, user story and acceptance criteria) in the "Story details or Jira key" card (step 2/2) and submits it.
- Red: the card and the text box.

**3. scrum18-03**
- Copilot finds the same story already in Jira (SCRUM-22), does not create a duplicate, and says "No Jira changes were made".
- Yellow: the result message, the SCRUM-22 table and the "No Jira changes" line.

**4. scrum18-04**
- The human starts the pipeline for the existing Jira story SCRUM-18, and Copilot shows "Working".
- Red: the typed `/run-pipeline SCRUM-18` command. Yellow: the working status.

**5. scrum18-05**
- Requirements were approved by the human, and Copilot moves on to the architecture stage.
- Red: "Answered: Approve". Yellow: Copilot's confirmation and the creation of `02-architecture.md`.

**6. scrum18-06**
- The pipeline stops at the architecture gate and offers Approve, Change or Stop.
- Red: the Decision card and the previous approval. Yellow: `02-architecture.md` was written.

**7. scrum18-07**
- The pre-tool hook blocked a duplicate `apply_patch` call (`duplicate_call`, 3 calls, limit 2), and Copilot redid the edit as a fresh change.
- Red: the terminal permission card (Allow Once / Skip / Explain) for the design review document.
- Yellow: the hook denial, Copilot's explanation, and "1 tool call blocked by a hook".

**8. scrum18-08**
- The pipeline stops again after the design review and waits for the human.
- Red: the Decision card for `03-design-review.md` and the earlier approval. Yellow: the hook note and the file write.

**9. scrum18-09**
- Before writing the implementation plan, Copilot asks permission to run the terminal command.
- Red: the Allow Once card. Yellow: "design review is approved, writing the implementation plan, then pausing before code changes".

**10. scrum18-10**
- The implementation plan (`04-impl-plan.md`) waits for the human before any code work starts.
- Red: the Decision card. Yellow: the plan write the human had allowed.

**11. scrum18-11**
- Overview: the three decisions (architecture, design review, implementation plan) are all answered "Approve".
- Red: the three answers. Yellow: the hook-blocked duplicate edit and the move to the next stage.

**12. scrum18-12**
- Copilot asks permission before running the project tests (`npm test`); a read-only `git status` ran without a prompt.
- Red: the Allow Once card and the plan approval. Yellow: "1 confirmation pending".

**13. scrum18-13**
- The baseline test run is green: 39 pass, 1 skipped, 0 fail, so the feature is already in the code and Copilot records evidence instead of inventing changes.
- Red: the permission card for recording the implementation result. Yellow: the `npm test` run and the result line.

**14. scrum18-14**
- The implementation result waits for the human before the review stage.
- Red: the Decision card for the implementation result. Yellow: the green baseline and the recorded result.

**15. scrum18-15**
- After the implementation result was approved, Copilot applies the `code-review-checklist` skill and asks permission to write the code review file.
- Red: the previous approval and the Allow Once card ("No blocking code-review finding remains; dependency audit is limited by the absent lockfile"). Yellow: the approval message, the skill read and "1 tool call failed".

**16. scrum18-16**
- The first code review write failed with a PowerShell "Illegal characters in path" error, and Copilot corrected the command and asked permission again instead of hiding the error.
- Red: the new Allow Once card ("Write SCRUM-18 code review correctly"). Yellow: the error output, Copilot's explanation and "1 confirmation pending".

**17. scrum18-17**
- The code review (`05-code-review.md`) is written and the pipeline stops for the human before the verify stage.
- Red: the Decision card (Approve / Change / Stop). Yellow: the earlier path error and the corrected "Write SCRUM-18 code review correctly" step the human had allowed.

**18. scrum18-18**
- The code review was approved, the pipeline is now in the verify stage, and Copilot asks permission to run the final test suite (`npm test`); a second confirmation (the self-sync command) is queued behind it.
- Red: the Allow Once card (1 of 2) and the "Answered: Approve" for the code review. Yellow: "Code review is approved. I'm at verification" and "2 confirmations pending". The "Allow All" button was not used, so each permission stays a separate human decision.

**19. scrum18-19**
- The final `npm test` was allowed and has run; Copilot now asks a second, separate permission to run the repository's self-sync command (`npm run sync:self`).
- Red: the Allow Once card for `npm run sync:self` and the code review approval. Yellow: "at verification", the allowed "Run final SCRUM-18 test suite" step and "1 confirmation pending".

**20. scrum18-20**
- Both verification commands (`npm test`, `npm run sync:self`) ran after the human allowed them, and Copilot now asks permission to write the verification report (39 passed, 0 failed, 1 skipped, self-sync found 8 of 15 fields).
- Red: the Allow Once card for the report and the code review approval. Yellow: the two allowed verification commands, "at verification" and "Creating verification".

**21. scrum18-21**
- The verification report (`06-verification-report.md`) is written and the pipeline stops for the human before the final publish-planning stage.
- Red: the Decision card (Approve / Change / Stop) and the code review approval. Yellow: the two allowed verification commands and the allowed "Write SCRUM-18 verification report" step.

**22. scrum18-22**
- Verification was approved, and Copilot prepares only a local draft PR description; Jira, Confluence and GitHub posting stay disabled until a separate publish approval.
- Red: the Allow Once card ("Prepare SCRUM-18 draft PR description", status "Draft; no pull request opened") and the verification approval. Yellow: the "PR description only" statement, "1 confirmation pending" and the verification report write the human had allowed.

**23. scrum18-23**
- The final gate: the draft PR description is ready, and the pipeline asks for a separate "Publish decision" because approving would open a PR and update Jira/Confluence for SCRUM-18.
- Red: the Publish decision card (Approve publishing / Change / Stop) and the verification approval. Yellow: "PR description only; posting disabled until explicit publish approval" and the allowed "Prepare SCRUM-18 draft PR description" step.

**24. scrum18-24**
- The human answered "Approve publishing"; Copilot checked the branch and remote with two commands and now asks a new, separate permission before using the Atlassian (Jira) tool.
- Red: the "Allow tool from atlassian?" card and the "Answered: Approve publishing" decision. Yellow: "Publishing is explicitly approved… create the commit and PR on the existing branch", "Ran 2 commands" and "1 confirmation pending".

**25. scrum18-25**
- While preparing the commit, Copilot tries to delete a stray file with `Remove-Item -Force`, and the before-hook stops it with "Human approval needed (approve_destructive_command): This command deletes files."
- Red: the "Run in terminal?" card (Allow Once / Skip / Explain). Yellow: Copilot separating SCRUM-18 evidence from unrelated work, "1 tool call blocked by a hook" and "1 confirmation pending".

### What the session log adds
- Human answers recorded as `human_response` so far: 5 stage decisions (10:15 to 10:29), 4 terminal permissions (10:17 to 10:27), 5 Jira reads on 7 Dec and 8 Dec (21:20, 21:20, 21:21, 10:00, 10:06), and the `/create-story` answer (21:15).
- 29 other permission requests were approved automatically by the VS Code policy (`host_policy`), such as file reads.
- One Jira read waited from about 22:19 on 7 Dec until 10:00 on 8 Dec for the human, which shows the pipeline does not continue without approval.
