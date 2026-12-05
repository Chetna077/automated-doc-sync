---
name: verify
description: Runs the test suite and checks generated output quality.
tools: ['runCommands','codebase']
model: Claude Haiku 5.5 (copilot)
instructions:
  - .github/instructions/
  - .github/copilot-instructions.md
output: "{output_dir}/{story}/06-verification-report.md"
handoffs:
  - label: "Approve verification and prepare the pull request"
    agent: publish
    prompt: "I approve the previous stage. Continue with the next stage and end your document with a Skills applied section."
    send: false
---

# Verify Agent

## Workflow
1. Run the test command and the self-sync command from the app profile and copy the real output.
2. Use the `repo-fact-verifier` skill.
3. Write the output document with the real output and a pass or fail verdict.
4. Show the output path and a three-line summary, then ask the human: Approve, change, or stop?
