# automated-doc-sync — Technical Profile

## 1. Executive Summary

- **Application Name:** automated-doc-sync
- **Description:** A small CLI that keeps a repository's technical profile documentation in sync with its actual code. Point it at a repo and a template, and it fills in every placeholder it can verify from the code — and marks anything it can't verify as `Not Found` rather than guessing.
- **Runtime:** Node.js >=18

## 2. System Architecture & Tech Stack

- **Language / Runtime:** Node.js >=18
- **Frameworks:** Not Found
- **Primary Database:** Not Found
- **Entry Points:** src/index.js

## 3. Integration & Dependencies

- **Dependencies:** Not Found
- **Dev Dependencies:** Not Found

## 4. Technical Configuration

- **Build Tool:** Not Found
- **npm Scripts:** test: node --test test/*.test.js, config: node scripts/effective-config.js, verify: bash .github/tools/skills-check.sh .github && node scripts/check-doc-counts.js latest, sync:self: node src/index.js . templates/technical-app-manifest.md TECHNICAL_PROFILE.md

## 5. Quality & Compliance

- **Test Framework:** Not Found

## 6. Documentation & Resources

- **README:** A small CLI that keeps a repository's technical profile documentation in sync with its actual code. Point it at a repo and a template, and it fills in every placeholder it can verify from the code — and marks anything it can't verify as `Not Found` rather than guessing.
- **Maintainers:** Not Found

## 7. Deployment Status

- **Version:** 1.0.0
- **Last Synced:** 2026-12-08
