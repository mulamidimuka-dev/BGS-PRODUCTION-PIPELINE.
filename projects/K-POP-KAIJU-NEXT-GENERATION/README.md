# K-POP KAIJU: NEXT GENERATION
**BGS project ID:** BGS-013  
**Studio:** BLIZZARD GAME STUDIO  
**Tagline:** LESS TALK, MORE PLAY.  
**Production philosophy:** PLUS ULTRA — AU-DELÀ DES LIMITES.

This directory contains the project-level design and production dossier for one complete 3D action-RPG. It is a documentation package, not a claim that the game has already been implemented, built, tested or released.

## Source-of-truth status
- **APPROVED / LOCKED:** Concept Master V1.1, 15/15 chapters, approved 2026-11-28. Earlier GDD chapters 01 and 02 were also approved.
- **DOCUMENTED:** This expanded package records recovered decisions and proposes detailed implementation requirements.
- **PROPOSED / NOT LOCKED:** New PLUS ULTRA expansions and any detail not present in the recovered approved record. These require owner approval before being treated as locked.
- **NOT IMPLEMENTED / NOT TESTED / NOT VALIDATED:** No game build or device test is certified by this documentation commit.

## Documents
- [Master specification](MASTER_SPECIFICATION.md)
- [Game Design Document](GDD/GDD_V1.1.md)
- [Technical Design Document](TDD/TDD_V1.0.md)
- [UX/UI specification](UX_UI/UX_UI_SPECIFICATION_V1.0.md)
- [Art, animation and asset bible](ART/ART_ASSET_BIBLE_V1.0.md)
- [Asset manifest and gap register](ASSETS/ASSET_MANIFEST_AND_GAP_REGISTER.md)
- [Production plan](PRODUCTION/PRODUCTION_PLAN_V1.0.md)
- [QA and Android release plan](QA/QA_ANDROID_RELEASE_PLAN_V1.0.md)
- [Claude production prompt](PROMPTS/CLAUDE_MASTER_PRODUCTION_PROMPT.md)

## Game identity
Year 3047. RESONANCE has changed the relationship between humanity and colossal lifeforms. KAIJU-000, classified as UNKNOWN THREAT EX, is the central unresolved threat. Four operatives and four numbered KAIJU RELICS form the known core of the player-facing identity.

## Regions
POP CITY · SKYLINE DISTRICT · NEON ARCADE · CRYSTAL FRONTIER · ABYSS GARDEN · KAIJU ZERO ZONE.

## Important constraints
- Primary reference device: Tecno Spark 40, Android 15, Chrome mobile, 4 GB RAM, 720×1600.
- Historical budget constraint: 0 USD. Prefer free/open-source tooling and assets; never assume paid services.
- Babylon.js + JavaScript/TypeScript + WebGL 2.0 is a candidate stack pending a representative performance prototype. It is not an approved final engine choice.
- The game must avoid voxel/cube placeholder aesthetics. Use original, coherent, detailed 3D characters and environments; optimize visual quality for mobile.
- Use original IP. References to other games, artists or K-pop aesthetics are inspiration only, never permission to copy protected characters, music, logos or assets.
- Claude must have its own authorized access to any private GitHub, OneDrive, Dropbox or Notion resources. A public link does not grant access to private assets.
