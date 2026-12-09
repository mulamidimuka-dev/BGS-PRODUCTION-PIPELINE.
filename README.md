# BLIZZARD GAME STUDIO — AUTONOMOUS PRODUCTION SYSTEM

**Less talk. More play.**  
**PLUS ULTRA · Au-delà des limites. On pousse encore plus loin.**

This repository is the independent production-control foundation for Blizzard Game Studio (BGS). It is separate from every game repository and every unrelated project.

## Mission

Provide a repeatable, traceable workflow for taking an approved BGS game from project brief to source, playable build, quality checks, and release packages.

The system is designed around these production areas:

1. **BGS Project Manager** — project identity, approved scope, decisions, and status.
2. **BGS Asset Library** — inventory and provenance of user-provided or legally sourced assets.
3. **BGS Asset Processor** — format checks, optimization, conversion planning, and license safeguards.
4. **BGS Build Factory** — repeatable build structure and versioned outputs.
5. **BGS QA & Test Center** — static checks, automated tests, regression tracking, and device-test reports.
6. **BGS Multiplayer Lab** — architecture and test planning for LAN and Internet multiplayer.
7. **BGS Android Factory** — Android packaging pipeline after browser validation.
8. **BGS Release Center** — release notes, artifacts, known issues, and delivery status.

## Current state

This is **Foundation 001**. It establishes repository structure, production rules, a project registry, and a GitHub Actions validation workflow.

It does **not** yet implement a game engine, asset importer, multiplayer server, HTML game builder, or Android compiler. Those will be added in later, separately verified increments.

## Repository map

- `config/game-registry.json` — BGS project registry template.
- `docs/ARCHITECTURE.md` — system boundaries and module responsibilities.
- `docs/PRODUCTION-WORKFLOW.md` — end-to-end production sequence.
- `docs/STATUS-MODEL.md` — strict approval/implementation/testing vocabulary.
- `docs/AUTONOMY-AND-LIMITS.md` — what can be automated and what requires human/device confirmation.
- `scripts/validate-foundation.mjs` — local structural and JSON validation.
- `.github/workflows/validate-foundation.yml` — automatic validation on pushes and pull requests.

## First operating rule

A short game command such as **“Crée K-POP OVERDRIVE”** should resolve the existing approved project context before any implementation begins. It must not silently invent missing approvals, overwrite another project, or claim a test passed when it did not run.

## Running the foundation check

Requires Node.js 20 or later:

```bash
npm run validate
```

GitHub Actions runs the same check automatically when repository files change.

## Device target

The initial user test target is a Tecno Spark 40 running Android 15 with 4 GB RAM, using Chrome. Browser-first delivery is the default; Android packaging follows only after the browser build is stable.

## Safety and asset rights

Every external asset must have a recorded source, license, attribution requirement, and redistribution permission before it is included in a distributable game. Visual modification does not remove copyright or license restrictions.
