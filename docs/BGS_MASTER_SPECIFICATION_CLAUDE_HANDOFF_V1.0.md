# BGS MASTER SPECIFICATION — CLAUDE HANDOFF V1.0

**Canonical full master dossier (Notion):** https://app.notion.com/p/43d99b5d9c74812c8e70ed1cb766f22c  
**Claude handoff index:** https://app.notion.com/p/43d99b5d9c74818daa09c480fcd302f0  
**Master project registry:** https://app.notion.com/p/43299b5d9c74810d9de0f042a456193e

This is the GitHub entry point for Claude and other BGS agents. The Notion page above contains the expanded studio-wide specification. Existing project-specific GDD/TDD pages remain authoritative for their projects.

## Studio identity
- BLIZZARD GAME STUDIO (BGS)
- LESS TALK, MORE PLAY.
- PLUS ULTRA — AU-DELÀ DES LIMITES.
- Mission: original games, universes, creative apps, engines, production tools and studio infrastructure.

## Source-of-truth hierarchy
1. Latest explicit user-approved decision.
2. Project-specific GDD/TDD/UX/UI/Art/Audio specifications.
3. BGS UPS and approved production protocols.
4. Master Project Registry.
5. Actual project repository state.
6. Asset manifests, licenses, tests and build artifacts.
7. This index.

Core Notion documents:
- [Master specification](https://app.notion.com/p/43d99b5d9c74812c8e70ed1cb766f22c)
- [Claude handoff](https://app.notion.com/p/43d99b5d9c74818daa09c480fcd302f0)
- [Registry](https://app.notion.com/p/43299b5d9c74810d9de0f042a456193e)
- [BGS UPS](https://app.notion.com/p/43d99b5d9c748167975bc1d5274005c9)
- [Universal Production Protocol](https://app.notion.com/p/43999b5d9c74811bb968efc4c9f77d5c)
- [Dual Production Pipeline](https://app.notion.com/p/43b99b5d9c748115ada1d4e9a361ff32)
- [Plugin Ecosystem](https://app.notion.com/p/43399b5d9c748105a958c0c9fbc8b9d1)
- [Dropbox Asset Audit](https://app.notion.com/p/43d99b5d9c7481b6a776f3e4beda1f3d)

## Status model
- CONCEPT / PROPOSED: idea, not approved.
- DOCUMENTED: requirements written.
- APPROVED / LOCKED: explicitly approved by user.
- IMPLEMENTED: code/content exists in the target repository.
- BUILD SUCCEEDED: named build completed and produced an artifact.
- TESTED: named tests actually ran and results are recorded.
- VALIDATED: acceptance criteria met in a stated environment.
- DELIVERED: exact artifact verified and handed over.

A commit is not a build; a build is not a test; CI checks are not physical-device validation. Never invent evidence.

## Portfolio and game design requirements
The registry includes games, apps, engines, infrastructure, subprojects, aliases and narrative elements. It therefore contains more entries than the historical count of 32 games. Keep categories separate and do not merge similar titles without evidence.

Every game GDD must cover: player promise, audience, pillars, genre/platform, session length, core loop, moment-to-moment mechanics, modes/player counts, controls/camera, tutorial/accessibility, characters/skills/opponents, maps/missions/content cadence, progression/save, UX/HUD/error/offline states, art/animation/VFX, audio/rights, architecture/performance/security/network, roadmap, risks, QA and acceptance criteria.

Existing project-specific documents include:
- AETHERIA: https://app.notion.com/p/43799b5d9c7481c9a0c2d88fec6afc5d
- DISCO FIASCO GDD: https://app.notion.com/p/43b99b5d9c748114a76dcb9f86628c51
- DISCO FIASCO TDD: https://app.notion.com/p/43b99b5d9c7481079645dbc97b84aa9b
- CROWNVERSE spec: https://app.notion.com/p/43a99b5d9c7481dbb657daefbb6cd8f5
- BESTIAL DOMINION index: https://app.notion.com/p/43b99b5d9c7481c78f8bc95e928cb2a7
- FOX DASH: https://app.notion.com/p/43c99b5d9c74816cae11f34db17dd7e6
- BLIZZTOON: https://app.notion.com/p/43999b5d9c7481dabb58f126317b584c
- MAW OF THE ABYSS: https://app.notion.com/p/43b99b5d9c748194b018f81fa8b5d9f5
- THE WORD DEVIL: https://app.notion.com/p/43399b5d9c7481818cb7c5ec22138f63
- SOLARIS CANYON: https://app.notion.com/p/43b99b5d9c74811497def6e72ba045cd
- AETHERSONIC GDD: https://app.notion.com/p/43b99b5d9c74812098ccef4f0ff33c5f
- AETHERSONIC TDD: https://app.notion.com/p/43b99b5d9c748111b028c49df161de85
- K-ZOMBIE: https://app.notion.com/p/43999b5d9c7481b89de3d934ff077e95
- CARDINALIS: https://app.notion.com/p/43a99b5d9c7481a380fdcfd15dc6c185
- K-POP OVERDRIVE handoff: https://app.notion.com/p/43299b5d9c7481398154cdbcf94de44c

## Visual and mobile standards
Project-specific art direction; neon is optional accent only. Prefer coherent, detailed characters/creatures/mechas, readable environments, purposeful animation and PBR where suitable. Low-poly assets only where style-appropriate or as internal placeholders. Target reference: Tecno Spark 40, Android 15, 4 GB RAM, 720×1600, Chrome mobile. This is a design constraint, not validation. Use LOD, culling, compressed textures, progressive loading, adaptive quality and measured memory budgets.

## Technology
**GLORION ENGINE 17:** documented architecture C = GLORION EDITOR + GLORION CODE + GLORION CORE + API/SDK. Core covers projects/resources, scenes/entities, runtime/input, rendering, physics/navigation, audio, saves/data, serialization/migrations and diagnostics. Editor covers Project Hub, Scene View, Hierarchy, Inspector, Asset Browser, Material Lab, Timeline, Code, Console, Profiler and Build Manager.

**GLORION ANIMA 17:** character/facial animation, mocap import, camera sequencer, cinematic timeline, scene composer, lighting/environment, VFX, dialogue/lip sync, music sync, film renderer, video export, replay and storyboard.

Other registered products: PRISM//FORGE 3D; VYRA AI (formerly BLIZZ AI); ORVYON AI; TWINLINK; BLIZZTOON; BLIZZARD ULTIMA ENGINE 42 / ULTIMA ENGINE 42 (name relationship to clarify); DREAM ENGINE TEST LAB. Plugin catalogue is a roadmap, not proof of implementation.

## Production pipeline
**New project:** concept → audit existing context/assets → GDD/TDD/supporting specs → user scope approval/GO → cumulative implementation → QA → build → artifact inspection → delivery.

**Existing project:** identify latest valid state → audit repository/branch/assets/licenses/workflows/builds/bugs → preserve working features → define next acceptance scope → implement/test/build/verify/deliver.

BGS UPS limits active game production to one game at a time. Keep all other projects documented and queued.

## Asset provenance and repositories
Each asset requires source, creator, license, attribution, modification/redistribution rights, format, size, target project, hash, optimization history and integration status. Dropbox presence does not prove license. Keep originals and provenance. Never publish unknown-license content, credentials, private SDKs, ROMs or personal data.

### Existing asset repository
**BGS Assets Library — PRIVATE:** https://github.com/mulamidimuka-dev/BGS-Assets-Library  
Its README describes a shared asset library for BGS projects and points to the `licenses/` folder: https://github.com/mulamidimuka-dev/BGS-Assets-Library/tree/main/licenses  
GitHub metadata showed approximately 1.7 GB on 2026-12-21. Claude must be authorized to access this private repository. Check each pack's own license before redistribution or shipping.

### Production-control repository
**BGS Production Pipeline — PUBLIC:** https://github.com/mulamidimuka-dev/BGS-PRODUCTION-PIPELINE.  
Existing docs: `docs/ARCHITECTURE.md`, `docs/PRODUCTION-WORKFLOW.md`, `docs/STATUS-MODEL.md`, `docs/AUTONOMY-AND-LIMITS.md`.

Other repositories are project-specific:
- https://github.com/mulamidimuka-dev/blizzard-game-studio — README describes an NSMB Co-op workspace; not the universal BGS repo.
- https://github.com/mulamidimuka-dev/blizzard-game-studios — README describes DEMONS: BEYOND THE STARS.

## Security and release evidence
No secrets in source/client. OAuth scopes minimal, tokens server-side, user data minimized. ChatGPT integrations do not automatically transfer to Claude; each account must authorize its own connectors.

A delivery report must include exact commit, workflow/run, test names/results, artifact name/path/type/size, SHA-256, installation steps, known issues and device-validation status. Distinguish CI, browser, emulator and physical-phone testing.

## Claude startup checklist
1. Open this file and the canonical Notion master specification.
2. Open Claude handoff, registry, UPS, universal protocol, dual pipeline, plugin ecosystem and asset audit.
3. Confirm Claude's GitHub connection can read the private BGS Assets Library.
4. Open the target project's GDD/TDD and inspect its actual repository/branch.
5. Preserve approved decisions; mark inferred additions PROPOSED.
6. Implement cumulatively, run actual tests, inspect logs/artifacts and report exact evidence.
7. If an access permission is missing, name the precise repository/account permission needed.