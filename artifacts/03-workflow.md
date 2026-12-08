# 3. Workflow

```mermaid
flowchart LR
  J[Jira story] --> P[/run-pipeline JIRA-ID/] --> C{{conductor}}
  C --> I[intake] --> D[doc-sync] --> B[build] --> R[review] --> V[verify] --> U[publish] --> T[report]
  H((Human: handoff button)) -.-> I & D & B & R & V & U & T
  T --> O[output/JIRA-ID/]
```

Order and gate come from `.github/config/pipeline.yml`.
