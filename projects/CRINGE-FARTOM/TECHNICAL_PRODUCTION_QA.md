# TECHNICAL ARCHITECTURE, PRODUCTION, QA & RELEASE
## V1.0

## 1. Engine decision
Recommended implementation: **Godot 4.x stable, 3D project, Mobile renderer first**, with a compatibility fallback only if target hardware testing requires it. Pin the exact engine/editor/export-template version once selected. Use Blender for original models, rigs, animations, modular environment pieces and export to GLB/glTF. Do not use Three.js as the final engine merely because Julius's animation inspiration comes from RobotExpressive.

Why: native Android packaging, 3D character controller, animation state machines, navigation, physics, UI and asset pipeline are all first-class game-engine needs. Reassess only if a documented technical spike proves another engine is materially better. Avoid an Unreal-scale pipeline as the default for a 4 GB mobile target.

## 2. Runtime architecture
- GameRoot: boot, scene transitions, service lifecycle.
- GameState: chapter, quest, faction and progression state.
- PlayerController: Julius and Cringe Fartom controllers.
- CharacterPresentation: animation, rig, equipment and cosmetic modularity.
- CombatDirector: hit detection, enemy AI, status, stagger, boss phases and rewards.
- CompanionDirector: Julius follow, commands, support and recovery.
- QuestDirector: data-driven quest states and objective events.
- WorldStreamer: scene/region loading, portals and memory budgets.
- InteractionSystem: ray/shape query, focus, prompts and action routing.
- Inventory/Equipment: item definitions, stats, equip and save.
- CustomizationStudio: modular appearance, presets and compatibility.
- UIManager: screens, HUD, navigation and responsive layout.
- AudioDirector: music, ambience, voice, SFX and spatial mixing.
- SaveService: versioned local persistence and safe writes.
- Telemetry/Debug: local-only diagnostics; no personal data collection by default.

Use signals/events and data resources for decoupling. Avoid a monolithic scene script.

## 3. Content architecture
Chapters, quests, dialogue, enemies, bosses, items, skills, regions and rewards must be data-driven resources (Godot Resources or validated JSON). Each content record needs stable IDs and schema version. Avoid hardcoding every chapter into one controller.

Scene organization suggestion:
- scenes/core/
- scenes/characters/player/
- scenes/characters/companions/
- scenes/enemies/
- scenes/bosses/
- scenes/worlds/manor/
- scenes/worlds/regions/
- scenes/dungeons/
- scenes/ui/
- data/chapters/
- data/quests/
- data/characters/
- data/enemies/
- data/bosses/
- data/items/
- data/skills/
- art/blender_sources/
- art/exports/glb/
- art/textures/
- audio/
- tests/

## 4. Performance strategy
Target profile: Tecno Spark 40 / Android 15 / 4 GB RAM / 720×1600. Treat this as a real constraint, not a guarantee.
- 30 FPS stable target on low preset; 45/60 only where hardware sustains it.
- Dynamic resolution and scalable render scale.
- LODs, occlusion culling, frustum culling, baked lighting where appropriate.
- Limit real-time shadow casters and transparent overdraw.
- Texture compression, mipmaps, atlases, streaming and cache budgets.
- Pool common VFX/projectiles and release resources on scene changes.
- Separate gameplay logic from expensive cosmetic effects.
- Avoid simultaneously loading every region. Stream one active region and its neighbor chunks as needed.
- Profiling must use actual target device; emulator and desktop results are not device validation.

## 5. Android input
Touch joystick left; camera drag on right region; contextual interact; attack/skill/dodge cluster on right. Buttons must have adequate touch size, no overlap with OS gesture zones and configurable opacity/scale. Keyboard/controller mappings may be used for desktop QA.

## 6. Blender and import pipeline
Create source .blend files, export .glb, and include import notes. Check transforms, scale, axes, skeleton, material slots, texture paths, animation clips and collisions. Use separate collision meshes. Keep high-poly source assets outside runtime builds. Record LODs and texture sizes. Automated import validation should fail on missing textures, invalid skeletons or unlicensed assets.

## 7. Build and CI
Create GitHub Actions workflow only after the actual Godot version and Android export environment are pinned. Workflow should:
1. Install pinned Godot and export templates.
2. Install pinned Java/Android SDK/build-tools.
3. Run headless project parse/import checks.
4. Run automated tests.
5. Export debug APK for QA; production signing only through user-configured GitHub secrets.
6. Verify APK exists and is non-empty.
7. Calculate SHA-256 and upload artifact.
8. Publish logs and test report.
Never commit signing keys, passwords or tokens.

## 8. QA and acceptance gates
### Gate A — character foundation
Julius and Cringe Fartom load with correct scale, rigs, materials and animation clips; Julius height target 0.60–0.68 of Cringe Fartom; no severe clipping in core locomotion.

### Gate B — manor vertical slice
Opening 10 chapters playable in sequence; chapter 10 boss, code, talisman, barrier, earring, coffin and awakening sequence work; save/reload preserves state.

### Gate C — post-awakening loop
Cringe Fartom playable; Julius follows and supports; one region, one dungeon, one boss, quests, gear and progression function.

### Gate D — systems
Customization presets persist; skill trees, inventory, equipment, quest tracking, map and settings work without decorative-only controls.

### Gate E — full campaign
All 60 chapters have unique authored content, working quest conditions, progression, bosses, rewards, save transitions and no softlocks. Chapter list existing in a document is not evidence this gate passed.

### Gate F — mobile performance
Run on physical target device; record FPS, memory, thermal behavior, load times, battery/heat observations, crash logs and control usability. Distinguish cloud/desktop/emulator tests from physical-device validation.

## 9. Definition of done
- Source project opens with pinned toolchain.
- No missing required runtime assets.
- All mandatory gameplay systems work.
- Main and side quests have valid progression and save behavior.
- No critical crash, softlock or save corruption.
- Performance meets declared target on actual test device.
- Android APK exists, installs and launches; SHA-256 recorded.
- Test report and known limitations accompany release.
- Status labels are evidence-based: DOCUMENTED, APPROVED/LOCKED, IMPLEMENTED, BUILD SUCCEEDED, TESTED, VALIDATED, DELIVERED.

## 10. Risks and mitigations
- **Scope:** 60 authored chapters is large. Use vertical slice and content gates; do not pretend a generated checklist equals content.
- **Mobile performance:** high-detail characters/environments may exceed 4 GB device limits. Use scalable assets, LODs, streaming and profiling.
- **Asset rights:** Dropbox presence does not grant commercial/redistribution rights. Audit every pack.
- **Art exactness:** image-generation boards may contain inconsistent details/text. Character model sheets and explicit numeric proportions become the production source of truth.
- **AI companion:** keep deterministic combat/navigation core; optional dialogue model must never be required for core gameplay or run unbounded on device.
- **Localization:** plan string tables early; launch language baseline French and English unless production scope changes.
