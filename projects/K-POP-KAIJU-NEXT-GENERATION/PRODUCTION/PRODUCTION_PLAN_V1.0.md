# PRODUCTION PLAN — V1.0
**K-POP KAIJU: NEXT GENERATION · BGS-013**

## 1. Production objective
Move from approved concept and partial GDD into a complete, buildable specification, then a measured vertical slice, then staged full production. This plan follows the BGS Universal Production, Build & Delivery Protocol V1.0.

## 2. Current state
- Concept Master V1.1: APPROVED / LOCKED, 15/15 chapters, 2026-11-28.
- GDD chapters 01-02: APPROVED / LOCKED.
- Expanded GDD/TDD and supporting files in this folder: DOCUMENTED; proposals remain NOT LOCKED.
- Engine: Babylon.js candidate, NOT VALIDATED.
- Assets: NOT AUDITED for this project.
- Game implementation: NOT VERIFIED.
- Build, tests and Android APK: NOT VERIFIED.

## 3. Production phases and gates
### Phase 00 — Source reconciliation
- Recover approved concept and GDD source details.
- Compare all recovered decisions with this dossier.
- Record unknowns instead of inventing canon.
**Exit:** source map and decision register reviewed.

### Phase 01 — Design completion
- Complete GDD, TDD, UX/UI, Art/Asset Bible, content systems and acceptance criteria.
- Separate baseline, proposed additions and owner decisions.
**Exit:** owner approval of full design scope.

### Phase 02 — Engine and performance benchmark
- Create the representative benchmark scene.
- Test the candidate stack on the target device.
- Record FPS, frame time, memory, load behavior, context recovery and input latency.
**Exit:** engine decision supported by measured evidence.

### Phase 03 — Vertical slice
- One operative, three AI companions, one representative zone, one standard KAIJU, one boss, one relic interaction, one mission and save/load.
- Include complete touch HUD and settings.
**Exit:** full loop playable and performance gate passed.

### Phase 04 — Core systems production
- Complete four operative kits.
- Squad AI, combat, relic synchronization, mission framework, progression and save migration.
**Exit:** systems tested individually and together.

### Phase 05 — World and content production
- Expand region-by-region across all six named regions.
- Add mission chains, KAIJU roster, bosses, narrative and rewards.
**Exit:** content coverage and memory budgets pass.

### Phase 06 — Polish and optimization
- Animation, VFX, audio, camera, UX, accessibility, balance and performance.
**Exit:** regression, usability and performance criteria pass.

### Phase 07 — Android packaging
- Stabilize web build first.
- Choose and pin Android wrapper/build tooling.
- Produce reproducible debug APK, then release package only with signing configured securely.
**Exit:** APK exists, non-empty, installable and checksum recorded.

### Phase 08 — Release validation
- Inspect CI logs and artifact.
- Run browser tests, Android package checks and physical-device smoke tests.
- Record cloud validation separately from owner device validation.
**Exit:** exact release artifact delivered with evidence.

## 4. Workstream ownership
Claude or the assigned implementation agent may coordinate:
- design documentation;
- code architecture and implementation;
- asset audit and import;
- build automation;
- QA evidence;
- release packaging.

Owner approval is required for new canon, final engine choice, major scope expansion, paid services, private access grants and public external announcements.

## 5. Risk register
| Risk | Impact | Mitigation |
|---|---|---|
| Babylon.js underperforms on target phone | Critical | Benchmark before engine lock |
| Too many high-detail skinned models | High | LOD, animation budgets, culling |
| Large assets exhaust storage/data | High | Compression, staged downloads, manifests |
| Companion AI blocks objectives | High | Navigation fallback and recovery tests |
| Boss VFX obscure telegraphs | High | VFX budgets and readability review |
| Missing/unclear asset licenses | Critical | Provenance gate before integration |
| Browser lifecycle/context loss | High | Pause/resume and recovery tests |
| Scope too large for one pass | High | Vertical slice and gated expansion |

## 6. Budget controls
Historical project budget constraint: 0 USD. Use free/open-source tools and free tiers only when they meet technical needs. Do not activate paid APIs, subscriptions, cloud compute or asset purchases without explicit owner approval. Do not assume free tiers are unlimited.

## 7. Change control
Each change request records: source, reason, affected documents/systems, impact, proposed resolution, owner decision and version. Approved baseline decisions are not overwritten by proposals.

## 8. Definition of done
A project phase is done only when its named artifacts exist, its acceptance criteria have evidence, known issues are listed and status is accurately recorded. A commit is not a build; a build is not a test; a test is not device validation.
