# BGS Production Workflow

## Stage 0 — Resolve the project

1. Match the user's short command to the exact BGS catalogue entry.
2. Retrieve prior approvals, locked decisions, constraints, and latest build state.
3. Identify the correct game repository and working branch.
4. Stop and ask one focused question only if a decision essential to safe implementation is missing.

## Stage 1 — Scope lock

Create a build brief containing:
- game ID and title;
- build and cycle number;
- approved LOTs included;
- explicit exclusions;
- target device and runtime;
- expected deliverables;
- acceptance checks.

Do not convert an unapproved proposal into an approved requirement.

## Stage 2 — Asset discovery and rights

1. Search the connected asset library for relevant user-owned files.
2. Inspect file type, dimensions, duration, size, and technical compatibility where possible.
3. Record source, creator, license, attribution, and redistribution rights.
4. Reject assets whose rights are unknown for a public or shareable release.
5. Optimize copies while preserving originals and provenance.

Dropbox is storage, not an automatic source of free game assets. A stored asset is not automatically licensed for redistribution.

## Stage 3 — Implementation

- Extend the latest accepted build cumulatively.
- Keep game-specific implementation in the game's own project space.
- Keep shared pipeline tooling in this repository.
- Prefer browser-playable HTML for the first user-facing milestone.
- Keep controls, UI, performance budgets, and offline behavior aligned with the approved project brief.

## Stage 4 — QA

Run the checks appropriate to the project:
- syntax and static checks;
- asset-path and missing-file checks;
- project-specific automated tests;
- browser launch and console checks where available;
- control, collision, save/load, and regression checks where implemented;
- performance measurements on available environments.

Record each check as passed, failed, blocked, or not run. Never infer a pass from the absence of an error report.

## Stage 5 — Device verification

The physical Tecno Spark 40 test is a separate gate. A user-side test is required for claims about actual device behavior, touch feel, heat, battery use, and sustained frame rate unless a real device test environment is available.

## Stage 6 — Multiplayer

Treat LAN and Internet multiplayer as separate network targets:
- LAN requires local discovery or explicit room connection and reliable local synchronization.
- Internet play requires an accessible server/backend, session management, synchronization, security, and operational hosting.
- GitHub stores source and can run automation; it does not itself provide a running game server.

Start with a small, measurable player-count target. Do not advertise multiplayer as functional until real clients have connected and completed repeatable tests.

## Stage 7 — Release

A release record must include:
- version/build ID;
- source commit;
- deliverable filenames and formats;
- automated test results;
- device-test status;
- known issues;
- asset/license audit status.

HTML is the first default deliverable. APK packaging follows after the browser build and Android packaging path are verified.
