# BGS Production System Architecture

## 1. System boundary

This repository is the central production-control system for Blizzard Game Studio. It is not itself a game and must not absorb unrelated repositories or projects.

Each BGS game remains an independently identifiable project. The production system coordinates approved specifications, assets, source code, tests, and releases without merging unrelated game code into this repository.

## 2. Modules

| Module | Responsibility | Initial status |
|---|---|---|
| Project Manager | Resolve project identity, approvals, constraints, and build history | Foundation documented |
| Asset Library | Search and inventory available assets and metadata | Planned |
| Asset Processor | Inspect formats, optimize assets, track transformations | Planned |
| Build Factory | Generate cumulative browser builds and later engine builds | Planned |
| QA & Test Center | Static checks, automated tests, regression reports | Foundation check implemented |
| Multiplayer Lab | LAN/online architecture and test plans | Planned |
| Android Factory | Package validated projects for Android | Planned |
| Release Center | Versioned release notes and deliverables | Planned |

## 3. High-level flow

`User command → Project Manager → approved scope/context → Asset Library → Asset Processor → Build Factory → QA → Release Center`

When a game requires multiplayer, the Multiplayer Lab contributes a separate network design and test plan. Android packaging is a later stage, not a substitute for browser validation.

## 4. Source-of-truth rules

- The latest explicit user-approved project decisions are authoritative.
- A repository's files are authoritative for the code currently stored there.
- A generated build is not considered tested merely because it was generated.
- A passing automated check does not prove performance or compatibility on the physical phone.
- Asset metadata must retain original source and license information.
- Project-specific work must stay in the correct project repository or clearly designated project folder.

## 5. Target architecture principles

- **Mobile-first:** browser builds must be usable on the target Android phone.
- **Progressive quality:** scalable visual settings rather than assuming desktop hardware.
- **Cumulative builds:** each build extends the latest accepted build, unless a documented restart is approved.
- **Traceability:** every build records source revision, scope, test results, and known issues.
- **Separation:** game-specific code, central pipeline code, and third-party assets remain clearly separated.
- **Honest QA:** report only checks actually executed and their observed results.
