# 1. Define project

**automated-doc-sync** is a tool that fills `{{Placeholder}}` tokens in documents from verified repository facts; anything unverifiable is `Not Found`.

It is built with an **agentic SDLC pipeline in GitHub Copilot Chat (agent mode)**. `/run-pipeline <JIRA-ID>` starts the conductor, which hands over to seven agents through handoff buttons. A human approves each stage. The result of a run is stored by Jira ID in `output/<JIRA-ID>/`.

| Item | Value |
|---|---|
| Story | SCRUM-1 |
| Framework | `.github/` (agents, prompts, instructions, skills, hooks, config, templates) |
| Configuration | `.github/config/`: stage order (`pipeline.yml`), token limits (`token-policy.json`), commands and folders (`config/app-profile.yml`) |
| Authorization | GitHub Personal Access Token typed into a VS Code password prompt (`.vscode/mcp.json`); Atlassian by MCP sign-in |
