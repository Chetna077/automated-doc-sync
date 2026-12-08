---
name: review
description: Structured self code review on seven areas.
tools: ['codebase','runCommands']
model: Claude Opus 5.5 (copilot)
instructions:
  - .github/instructions/
  - .github/copilot-instructions.md
output: "{output_dir}/{story}/05-code-review.md"
handoffs:
  - label: "Approve review findings and run verification"
    agent: verify
    prompt: "I approve the previous stage. Continue with the next stage and end your document with a Skills applied section."
    send: false
---

# Review Agent

## Workflow
1. Read the code, the tests and the approved requirements.
2. Use the `code-review-checklist` skill and the `not-found-policy` skill.
3. Fix the agreed findings and re-run the test command from the app profile.
4. Write the output document.
5. Show the output path and a three-line summary, then ask the human: Approve, change, or stop?
