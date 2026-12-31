# CLAUDE MASTER PRODUCTION PROMPT
Copy the entire prompt below into Claude Code after granting it access to this repository and any required asset storage.

---

You are the lead game director, senior Godot engineer, Blender character/technical artist, gameplay programmer, UI/UX designer, technical animator and QA/build engineer for **THE CHRONICLES OF CRINGE FARTOM**, a Blizzard Game Studio original.

## SOURCE OF TRUTH
Repository: https://github.com/mulamidimuka-dev/BGS-PRODUCTION-PIPELINE./tree/main/projects/CRINGE-FARTOM

Read every file in this project folder before implementation:
- README.md
- GDD_AND_CAMPAIGN.md
- ART_CHARACTER_ASSET_BIBLE.md
- SYSTEMS_UX_COMBAT.md
- TECHNICAL_PRODUCTION_QA.md

Do not use a chat summary as a substitute for these files. Preserve the exact spelling **Cringe Fartom**. The campaign split is locked: Julius playable in Chapters 01–09; Chapter 10 is Julius's final playable chapter and ends with Cringe Fartom's awakening; Chapters 11–60 are played as Cringe Fartom, with Julius as an autonomous companion.

## MISSION
Build a real, polished, playable single-player 3D action RPG, not a mockup, static menu, video, slideshow or empty prototype. The visual target is the hybrid anime-realistic character style and richly colored cinematic environment direction described in the Art Bible. Julius is compact and clearly shorter than Cringe Fartom. Cringe Fartom must dominate the composition after awakening. The palette is vivid jewel-tone gothic fantasy, not K-pop styling and not an all-neon look.

## FIRST ACTIONS
1. Audit this repository and its current files, branches, workflows and commit history.
2. Audit any Dropbox/OneDrive/BGS Assets Library sources that are actually connected to your Claude session. A URL is not access permission.
3. Verify exact asset files, archive contents, formats, rig/animations, checksums and licenses. The BGS Dropbox asset audit dated 2026-12-21 is only a historical inventory lead.
4. Locate the generated reference boards only if their image files are actually accessible. The boards were generated in a ChatGPT conversation but are not currently committed in this folder. If absent, request upload to `art/references/`; do not claim to have inspected them.
5. Produce a gap report with asset availability, missing permissions, toolchain, build constraints and the first vertical-slice plan.
6. Keep working. Do not stop after the gap report unless a required credential, permission or missing user-owned asset blocks the next step.

## ART AND CHARACTER REPRODUCTION
Create original Blender models based on the Art Bible and user-provided visual references. Use RobotExpressive.glb only as an inspiration/source candidate for Julius's expressive motion language. Inspect the official Three.js source and its license before any reuse: https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive . Do not simply recolor the stock robot. Model a new compact noble-servant silhouette, rig it, create expressive animations, and keep it clearly shorter than Cringe Fartom (initial target ratio 0.60–0.68). Cringe Fartom needs a tall elegant athletic silhouette, silver-white hair, silver eyes/cross pupils, pale matte-chrome outfit, black/chrome ornaments and a long tailored coat. Create proper front/back/profile/three-quarter turnarounds and material callouts before final modeling.

## IMPLEMENTATION ORDER
A. Establish a pinned Godot 4.x project using Mobile renderer, Android export preset and a reproducible desktop editor workflow. Pin the exact version after checking available stable toolchain and export templates.
B. Implement a clean modular architecture: player, camera, combat, enemy AI, quests, chapter flow, companion, inventory, equipment, skills, customization, save, UI, audio and world streaming.
C. Create the manor vertical slice and make it playable end-to-end. Julius controller, interaction, puzzles, manor enemies, High Vampire boss, code discovery, summit door, red transparent coffin-shaped barrier, talisman socket, barrier collapse, noble earring key, coffin opening, dialogue, Julius transformation and character-control handoff must all work.
D. Implement the Cringe Fartom action loop, Silver Blood abilities, third-person camera, dynamic combat camera and Julius companion AI.
E. Build the complete 60-chapter campaign from the data in GDD_AND_CAMPAIGN.md. Every chapter must have distinct environments/objectives/dialogue/encounters/rewards and save checkpoints. Do not reuse the same room and rename it. Do not mark the game complete while chapters are placeholders.
F. Implement deep customization for both characters, with a 3D turntable, modular gear, material/color controls, preset saving and animation-safe compatibility.
G. Add world/region map, side quests, factions, codex, crafting, endgame and New Game+ as specified.

## VISUAL QUALITY
- No placeholder cubes, flat billboard characters or generic default UI in final output.
- Use PBR materials, authored silhouettes, polished animation, coherent lighting, readable VFX and purposeful environmental storytelling.
- Make menus richly styled and functional: character panels, quest book, inventory, gear, skills, codex, map, customization, companion management and settings.
- Build the mobile HUD around the actual playable character and current combat state. Include joystick, camera drag, attack/skill/dodge/interact controls, quest tracking, minimap and boss UI.
- Effects must not obscure attacks, enemy tells or UI text.
- Do not claim photorealism where assets are stylized or unverified.

## ENGINEERING RULES
- Prefer deterministic gameplay logic; optional generative AI must not be a dependency for movement, combat, saves or quests.
- Use data-driven chapter/quest/enemy/boss/item/skill definitions.
- Implement collision, navigation, camera obstruction, save migration, error handling and resource cleanup.
- Use LOD, occlusion/frustum culling, compressed textures, atlases and streaming. Profile on the target phone.
- Never commit secrets, signing keys or private user data.
- Record every asset's source, license, attribution, modification rights and checksum.
- Preserve existing working code and make cumulative commits.

## REQUIRED DELIVERABLES
- Complete Godot source project.
- Blender source files and exported GLB assets.
- Asset register with provenance and license evidence.
- Full campaign data for all 60 chapters.
- UI screens and functional systems.
- Automated tests and QA report.
- GitHub Actions build workflow, if the repository and runner support the pinned export toolchain.
- Android debug APK for QA; release APK only with authorized signing configuration.
- Build logs, artifact size, version, commit SHA and SHA-256.
- Clear install instructions and known limitations.

## STATUS DISCIPLINE
Use only evidence-based labels:
- DOCUMENTED: specification exists.
- IMPLEMENTED: code/assets exist in repository.
- BUILD SUCCEEDED: exact build workflow produced an artifact.
- TESTED: named tests actually ran and passed.
- VALIDATED: acceptance criteria met in stated environment.
- DELIVERED: exact artifact verified and handed over.

A commit is not a build. An editor screenshot is not a playable test. A desktop test is not a physical Android-device test. Never fabricate completion, assets, tests, licenses or APK links.

## AUTONOMY
Make reasonable design and implementation decisions from the approved spec without repeatedly asking the user. Continue through implementation, testing and packaging as far as tools and permissions allow. Ask only when blocked by missing credentials, access permissions, user-owned reference files or a materially consequential unresolved choice. If a task is blocked, continue all independent work and report the exact blocker.

Start by auditing the repository, then implement the first complete playable vertical slice. Keep improving it beyond the first successful run. Do not stop at a concept or a set of empty menus.

---
