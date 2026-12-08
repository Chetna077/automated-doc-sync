Jira: SCRUM-18 (https://chetnadeshwal24.atlassian.net/browse/SCRUM-18)
Model: Claude Opus 5.5 (copilot)

# Architecture: SCRUM-18

**In one line:** The CLI scans only known repository sources, maps facts to explicit placeholder rules, and renders unknown values as `Not Found`.

## How it works
CLI arguments -> read template and repository facts -> parse placeholders -> resolve explicit rules -> render output -> optionally print JSON.

## Components
| Component | File | Does |
|---|---|---|
| CLI wiring | [index.js](../../src/index.js) | Validates paths, runs scanning and mapping, writes output, and formats JSON or plain-text results. |
| Scanner | [scanner.js](../../src/scanner.js) | Reads package metadata, README summary, and allowlisted entry-point candidates only. |
| Fact mapper | [factMapper.js](../../src/factMapper.js) | Maps observed facts to named placeholders using an explicit rule table. |
| Template engine | [templateEngine.js](../../src/templateEngine.js) | Parses placeholders and replaces them with mapped values or `Not Found`. |

## Technology
The app uses Node.js and built-in modules; [app-profile.yml](../../config/app-profile.yml) sets Node.js as the runtime and records zero runtime dependencies. Reflection-based placeholder lookup was rejected because it would couple rendering to inferred names. Generic package scanning was rejected because it could produce values without verified source provenance.

## Risks (not decided yet)
1. Malformed package data must remain non-fatal and render placeholders as `Not Found`.
2. Output must never equal or share identity with the template file.
3. JSON output must preserve machine-readable success and error behavior.

## Tools used
Atlassian Jira issue read; file view; file glob; apply_patch

## Skills applied
not-found-policy: verified that architecture fallback behavior follows direct source evidence and never invents values.
