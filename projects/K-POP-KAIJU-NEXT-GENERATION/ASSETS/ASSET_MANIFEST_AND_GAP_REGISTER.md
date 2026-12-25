# ASSET MANIFEST & GAP REGISTER
**K-POP KAIJU: NEXT GENERATION · BGS-013**

## 1. Current evidence
The available project context identifies a private BGS asset library, but no K-POP KAIJU-specific asset has been verified as imported, licensed for this project or integrated into a build. Therefore all project asset counts remain **NOT AUDITED**.

Private shared library reference: https://github.com/mulamidimuka-dev/BGS-Assets-Library  
This repository is private. Claude needs explicit access through its own GitHub account. The existence of a file in the library does not prove its license permits redistribution or use.

## 2. Required manifest fields
Every asset record must include:
- asset_id;
- display_name;
- category;
- source_url or source_repository_path;
- creator / publisher;
- license_name and license_url;
- commercial_use_allowed;
- redistribution_allowed;
- modification_allowed;
- attribution_required;
- source_format;
- runtime_format;
- file_size;
- dimensions / polygon count / bone count where applicable;
- import settings;
- target region or character;
- status: MISSING / LOCATED / LICENSE_CHECKED / IMPORTED / OPTIMIZED / INTEGRATED / TESTED.

## 3. Initial asset gap register
| ID | Asset group | Required items | Current state |
|---|---|---|---|
| A-001 | Four operatives | 4 original humanoid models, rigs, facial setup, LODs | NOT AUDITED |
| A-002 | Character animation | locomotion, combat, dodge, skills, hit, victory | NOT AUDITED |
| A-003 | KAIJU | standard enemy, elite variants, boss, KAIJU-000 confidential concept | NOT AUDITED |
| A-004 | KAIJU animation | locomotion, attacks, stagger, phase transitions | NOT AUDITED |
| A-005 | Relics | 4 numbered relic models and VFX | NOT AUDITED |
| A-006 | Environments | six region kits and modular props | NOT AUDITED |
| A-007 | World systems | terrain, foliage, buildings, decals, collision | NOT AUDITED |
| A-008 | VFX | resonance, impact, skills, boss telegraphs | NOT AUDITED |
| A-009 | UI | HUD, icons, menus, portraits, fonts | NOT AUDITED |
| A-010 | Audio | original music, ambience, combat SFX, UI SFX, voices | NOT AUDITED |
| A-011 | Cinematics | intro, transitions, boss intros, victory | NOT AUDITED |
| A-012 | Platform | splash, store art, screenshots, app icon | NOT AUDITED |

## 4. Sourcing rules
Prefer original commissioned/created assets or free assets with clear commercial-use terms. Verify every license individually. Do not assume “free download” means commercial use, redistribution or modification is allowed. Do not use ripped game assets, fan exports, artist likenesses, K-pop music recordings or copyrighted choreography.

## 5. Mobile optimization targets
Initial targets to benchmark, not universal fixed limits:
- use LODs for all focal characters and large creatures;
- avoid excessive simultaneous skinned meshes;
- use compressed textures and mipmaps;
- prefer instancing for repeated props;
- pool short-lived VFX;
- limit transparent particles and dynamic shadows;
- keep source and runtime assets separate;
- measure total download size, peak memory and transition memory.

## 6. Audit workflow
1. Request/obtain access to the private asset repository if required.
2. List candidate assets by type and format.
3. Inspect actual file metadata and integrity.
4. Read license and provenance evidence.
5. Preview/import in a clean test scene.
6. Measure device impact.
7. Record approved usage and runtime conversion.
8. Update this register with exact file paths and hashes.

No placeholder asset is to be marked integrated. No asset is considered licensed until evidence is recorded.
