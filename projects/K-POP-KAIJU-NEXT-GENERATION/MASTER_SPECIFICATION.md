# MASTER SPECIFICATION — K-POP KAIJU: NEXT GENERATION
**BGS-013 · Version 1.0 dossier · 2026-12-25**

## 1. Purpose
Define one coherent, production-ready game project from the recovered approved concept baseline through design, technical architecture, art, content, production, QA and Android delivery. This document is the project index and precedence guide for Claude and other production agents.

## 2. Source authority and status discipline
### Recovered approved baseline
- Concept Master V1.1: all 15 chapters approved on 2026-11-28.
- GDD chapters 01 and 02: approved before the GDD was paused for continuation.
- Setting: year 3047.
- Central phenomenon: RESONANCE.
- Central unknown threat: KAIJU-000 / UNKNOWN THREAT EX.
- Four named core operatives and their combat identities:
  - GATLING — TITAN PULSE
  - BLIZZ — ZERO VEIL
  - GREY — SYNAPSE EDGE
  - VLAD — VESPER CROWN
- Four numbered KAIJU RELICS with resonance compatibility/synchronization as a core concept. Exact relic names, numbers-to-character mapping and full mechanics are not recovered here; do not fabricate them as historical approvals.
- Six known regions: POP CITY, SKYLINE DISTRICT, NEON ARCADE, CRYSTAL FRONTIER, ABYSS GARDEN, KAIJU ZERO ZONE.
- Third-person 3D action-RPG; solo play with three AI companions; four-person active team.
- Semi-open world with progressive loading.
- Colorful K-pop visual direction, with Boy With Luv / Beep Beep cited as tonal references, not as licensed music or a copying target.
- Target environment: Tecno Spark 40, Android 15, Chrome; historical budget 0 USD.
- Babylon.js, JavaScript/TypeScript and WebGL 2.0 were proposed candidates pending prototype validation.

### New PLUS ULTRA proposals
The expanded combat, narrative, content, progression, UI and production systems in the linked documents are detailed proposals created to make the project buildable. They are **PROPOSED / NOT LOCKED** until the owner approves them. Any conflict with the recovered approved baseline must be resolved in favor of the approved baseline.

### Status vocabulary
CONCEPT · DOCUMENTED · PROPOSED · APPROVED/LOCKED · IMPLEMENTED · BUILD SUCCEEDED · TESTED · VALIDATED · DELIVERED.
A document commit proves only that documentation exists. It does not prove code, assets, tests, build or device validation.

## 3. Product vision
A colorful, character-led, third-person 3D action-RPG where a four-operative squad investigates a world transformed by RESONANCE, fights colossal KAIJU threats, synchronizes with four numbered KAIJU RELICS and uncovers the truth behind KAIJU-000. K-pop energy informs rhythm, stagecraft, fashion, expressive animation and event presentation without turning the world into a generic neon city or a licensed-music clone.

## 4. Design pillars
1. **Squad identity:** four distinct operatives with complementary combat roles and recognizable silhouettes.
2. **Resonance mastery:** readable links between character, relic, enemy weakness and environmental phenomena.
3. **Kaiju-scale spectacle:** encounters that make colossal creatures feel physically imposing while remaining playable on a phone.
4. **Colorful performance energy:** stylish movement, synchronized finishers, expressive presentation and original music direction.
5. **Exploration with purpose:** six distinct regions, each with a strong visual identity, combat ecology and narrative discoveries.
6. **Mobile-first responsiveness:** scalable graphics, compact UI, touch-first controls and progressive content loading.
7. **PLUS ULTRA production quality:** no placeholder cubes, no fake completion claims, no unlicensed asset assumptions.

## 5. Player experience and structure
- Camera: third-person, over-the-shoulder exploration and adaptive combat framing.
- Squad: one directly controlled operative plus three AI companions in solo mode.
- Active team: four operatives.
- World: semi-open, segmented into regions and streaming cells.
- Core loop proposal: deploy → explore/scan → encounter → fight → collect resonance evidence/rewards → improve squad/relic synchronization → unlock deeper region access → confront a major KAIJU threat.
- Major encounter loop proposal: scout → identify resonance signature → exploit readable weak points → manage squad abilities → stagger/break phase → finish or contain.
- The game is designed for single-player first. Online co-op is not part of the recovered approved baseline and is a future feasibility decision, not a promised launch feature.

## 6. Known characters
| Operative | Combat identity | Historical detail |
|---|---|---|
| GATLING | TITAN PULSE | Name and title recovered; full kit not recovered |
| BLIZZ | ZERO VEIL | Name and title recovered; full kit not recovered |
| GREY | SYNAPSE EDGE | Name and title recovered; full kit not recovered |
| VLAD | VESPER CROWN | Name and title recovered; full kit not recovered |

Detailed kits in the GDD are proposals until approved. Do not change the four names or identities.

## 7. KAIJU RELICS
Four numbered relics are part of the approved core. Their exact official names, visual forms, acquisition order and character mapping are NOT DOCUMENTED in the recovered source. This dossier therefore defines a generic relic framework only: identity, resonance compatibility, synchronization level, passive effect, active effect, visual response and upgrade path. Claude must preserve the numbered placeholders until authoritative names and mappings are recovered or approved.

## 8. Regions
- **POP CITY:** colorful cultural and commercial center; exact narrative and map boundaries proposed.
- **SKYLINE DISTRICT:** elevated urban architecture and vertical traversal opportunities; proposed.
- **NEON ARCADE:** entertainment district; neon remains an accent, not the entire palette.
- **CRYSTAL FRONTIER:** crystalline terrain and resonance phenomena; proposed.
- **ABYSS GARDEN:** dense, mysterious bio-environment; proposed.
- **KAIJU ZERO ZONE:** high-threat region associated with KAIJU-000; proposed details require approval.

The six region names are recovered. Their exact biome boundaries, quest counts, boss roster and unlock order are not documented.

## 9. Narrative guardrails
The year 3047, RESONANCE and KAIJU-000 are baseline facts. The detailed origin of RESONANCE, political factions, character biographies, twists, endings and chronology are open design work. The GDD supplies a coherent proposed narrative framework but must not label it as previously approved canon.

## 10. Technical direction
- Candidate: Babylon.js + TypeScript/JavaScript + WebGL 2.0.
- Delivery path: web-first playable build in Chrome; evaluate Android packaging only after the browser build is stable.
- Native Android packaging may use a suitable wrapper if justified by performance, offline behavior and device integration. It must not be assumed to improve 3D performance automatically.
- Engine selection gate: benchmark a representative character, one small region, combat VFX, AI squad and one KAIJU encounter on the target phone before locking the engine.
- If the candidate fails the minimum performance gate, document evidence and recommend a suitable free alternative. Do not silently switch engines.

## 11. Target device and quality goals
Reference: Tecno Spark 40, Android 15, Chrome mobile, 4 GB RAM, 720×1600. Proposed performance goals: stable 30 FPS target on low profile; 60 FPS optional on capable devices; adaptive render scale; controlled draw calls; texture budgets; LOD; occlusion/frustum culling; pooled effects; asynchronous asset loading. These are acceptance targets, not measured results.

## 12. Content scope
The initial production plan should prioritize a vertical slice:
- One playable operative with a complete basic combat loop.
- Three AI companions using the other operatives.
- One small representative area from a named region.
- One standard KAIJU enemy and one phase-based major KAIJU encounter.
- One relic synchronization interaction.
- Mobile HUD, pause/settings, save/load, accessibility basics.
- A full performance and asset pipeline test.

Only after the vertical slice meets its gates should production scale toward all six regions and the full roster/content.

## 13. Required project documents
GDD, TDD, UX/UI specification, Art & Asset Bible, Asset Manifest & Gap Register, Production Plan, QA/Android Release Plan and Claude Master Production Prompt. Any Audio Bible, narrative bible or localization matrix may be added as separate files when content is ready.

## 14. Non-goals for the first release
- No promise of online co-op.
- No promise of MMO-scale shared world.
- No paid backend requirement.
- No assumption of licensed K-pop tracks.
- No claim that all six regions, all KAIJU or all animations exist before implementation evidence.
- No unlicensed use of third-party characters, songs, choreography, trademarks or ripped game assets.

## 15. Acceptance gates
G0 source reconciliation → G1 GDD approval → G2 engine benchmark → G3 vertical-slice implementation → G4 mobile performance and QA → G5 content scale-up → G6 Android packaging → G7 artifact verification and device validation. Each gate requires recorded evidence.
