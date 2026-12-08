Jira: SCRUM-18 (https://chetnadeshwal24.atlassian.net/browse/SCRUM-18)
Model: Not Found

# Requirements: SCRUM-18

**In one line:** Fill supported template placeholders only from verified repository facts and use `Not Found` without crashing when a value is unavailable.

## Story
| Item | Value |
|---|---|
| Summary, type, status, priority | Fill placeholders only from verified repo facts; Task; To Do; Medium |
| Parent | [SCRUM-17](https://chetnadeshwal24.atlassian.net/browse/SCRUM-17), Agentic SDLC: Automated Documentation Sync |
| Scope | In: verified package and README facts, safe fallback, unchanged templates, output-path guard, JSON CLI result. Out: values inferred without a real source. |

## Requirements
| ID | Requirement |
|---|---|
| FR-1 | A placeholder backed by a value in `package.json` or `README.md` must render the exact verified value. Acceptance: AC1. Source: [scanner.js](../../src/scanner.js), [factMapper.js](../../src/factMapper.js), [templateEngine.js](../../src/templateEngine.js). |
| FR-2 | Missing, empty, malformed, or unsupported sources must render `Not Found` and not crash. Acceptance: AC2. Source: [scanner.js](../../src/scanner.js), [templateEngine.js](../../src/templateEngine.js). |
| FR-3 | The input template must remain unchanged and the output path must differ from the template path. Acceptance: AC3. Source: [index.js](../../src/index.js). |
| FR-4 | The `--json` flag must return machine-readable results, including success or error status. Acceptance: AC4. Source: [index.js](../../src/index.js). |
| NFR-1 | Verification behavior must be covered by unit, integration, CLI, and overwrite-guard tests. Source: [test/](../../test/). |

## Answers given by the human
| Question | Answer |
|---|---|
| Open readiness questions | None |
| [pending] Items | None |

## Tools used
Atlassian Jira issue read; file view; file glob

## Skills applied
jira-story-readiness: checked the existing SCRUM-18 story for summary, description, acceptance criteria, parent, scope, and open questions; the story is complete for this requirements pass.
