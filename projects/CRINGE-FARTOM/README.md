# THE CHRONICLES OF CRINGE FARTOM
**BLIZZARD GAME STUDIO · by Mulami**  
**PLUS ULTRA — Less talk. More play.**

> Original single-player 3D action RPG. Hybrid anime-realistic characters, richly colored cinematic environments, gothic vampire fantasy, silver-blood magic, deep customization, companion AI and a 60-chapter campaign.

## Project status
- **DOCUMENTED:** this production brief and its supporting specifications.
- **APPROVED / LOCKED:** title spelling, protagonist/companion identity, 60-chapter structure, Julius playable through chapter 10, Cringe Fartom playable from chapter 11, hybrid art direction, third-person camera family, vibrant non-K-pop palette, advanced avatar customization.
- **NOT IMPLEMENTED:** game code, Blender models, rigs, animations, final environments, audio, UI runtime, Android package.
- **NOT TESTED / NOT VALIDATED / NOT DELIVERED:** no playable build or APK is claimed.

## Start here
1. [Master GDD and 60-chapter campaign](GDD_AND_CAMPAIGN.md)
2. [Character, art and asset bible](ART_CHARACTER_ASSET_BIBLE.md)
3. [UX/UI, combat, progression and customization](SYSTEMS_UX_COMBAT.md)
4. [Technical architecture, production and QA](TECHNICAL_PRODUCTION_QA.md)
5. [Claude production prompt](CLAUDE_MASTER_PROMPT.md)

## Core identity
- **Julius:** a compact, noble, expressive mechanical servant, inspired by the expressive proportions and animation language of Three.js RobotExpressive.glb, but redesigned as an original vampire-house attendant. He must remain visibly smaller than Cringe Fartom.
- **Cringe Fartom:** tall, elegant, athletic vampire lord with silver-white hair, silver eyes and cross-shaped pupils; a pale matte-chrome outfit with matte-black/chrome ornaments and a long, sharply tailored coat.
- **Visual direction:** hybrid anime-realistic characters + detailed cinematic environments; vivid jewel colors, daylight and readable color contrast. Not K-pop styling and not an all-neon look.
- **Campaign:** chapters 01–09 Julius exploration/prologue; chapter 10 Julius's final playable chapter and Cringe Fartom's awakening at its end; chapters 11–60 Cringe Fartom's campaign. Julius becomes an autonomous companion.

## Critical scope note
The 60 chapters are the intended complete campaign, but content must be implemented as a coherent vertical slice first and expanded through data-driven chapter packs. Do not fake chapter completion with repeated rooms or placeholder objectives. The first playable milestone is the complete opening sequence and a representative playable loop; full campaign completion is a later acceptance gate.

## Visual references
The concept boards generated in the ChatGPT conversation are direction references, not files currently committed here. Claude must request/locate the actual image files in the user's supplied workspace or ask the user to upload them to `art/references/`. Never claim to have inspected a reference image that is not accessible in the repository or connected storage.

## Asset provenance
Dropbox's BGS asset audit (2026-12-21) reported shared fantasy assets including gothic architectural structures, free 3D anime characters, fantasy races, dungeon monsters, locomotion, magic projectile VFX, graveyard/dungeon/environment kits, UI and audio packs. This is a dated inventory snapshot, not proof the files remain available or that their licenses permit redistribution. Re-audit files, extract archives, inspect contents and record exact licenses before integration.

## Build target
A single-player Android-first 3D RPG with scalable desktop/editor development. Target-device profile recorded by BGS: Tecno Spark 40, Android 15, 4 GB RAM, 720×1600. Use adaptive quality and test on actual hardware. Do not promise console/PC parity or a 60-chapter APK before evidence exists.
