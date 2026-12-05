# 7. Other evidence (etc.)

| Item | Evidence |
|---|---|
| Hooks (only two) | `.github/hooks/hooks.json`: BEFORE (preToolUse) `before-hook.js` (secret in commit, token rules decline/ask); AFTER (postToolUse) `after-hook.js` (schema check, token log, `done_*` warnings, doc drift). The after hook only warns; it never edits a result |
| Token utilisation | Rules in `.github/config/token-policy.json`; real tool-call history in `.github/logs/token-usage.log` (203 lines) |
| Risky operations | Before hook asks first (`approve_*`: Jira writes, commit, push, pull request, delete) and the after hook records it (`done_*`); a commit with a secret is declined |
| MCP (`.vscode/mcp.json`) | `atlassian` and `github` |
| Tests | 40 (`npm test`) and 8 hook tests (`node --test test/hooks/*.test.js`); skills check `.github/tools/skills-check.sh` |
| Command-line run | `copilot --agent=conductor --prompt "Run the pipeline. STORY=SCRUM-1"` (from the Copilot CLI docs; not run live yet) |
| Not yet done | A fresh `/run-pipeline` run with the new framework: `output/<JIRA-ID>/` appears only after it |
