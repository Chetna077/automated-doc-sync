Jira: SCRUM-18 (https://chetnadeshwal24.atlassian.net/browse/SCRUM-18)
Model: Claude Opus 5.5 (copilot)

# Design review: SCRUM-18

**In one line:** Three design decisions are resolved; no High-severity finding remains open.

| # | Finding | Severity | Decision |
|---|---|---|---|
| 1 | Placeholder resolution must come from verified sources, not naming conventions. | High | Keep the explicit rule table and `Not Found` fallback. |
| 2 | The output path must not overwrite the input template. | Medium | Preserve the path and file-identity guard in [index.js](../../src/index.js). |
| 3 | Missing or malformed metadata must not stop rendering. | Medium | Scanner failures return unavailable facts; rendering continues. |

**Decisions agreed:** Verified facts only, explicit placeholder rules, `Not Found` fallback, output/template separation, and machine-readable JSON behavior.

**Architecture changes:** None.

## Tools used
File view; PowerShell file write

## Skills applied
not-found-policy: confirmed that the design does not infer values and preserves `Not Found` for unavailable or malformed facts.
