# ART, ANIMATION & ASSET BIBLE — V1.0
**K-POP KAIJU: NEXT GENERATION · BGS-013**  
**Status:** DOCUMENTED / PROPOSED. No asset is considered integrated merely because it appears in this specification.

## 1. Visual direction
A colorful, expressive, high-quality 3D action-RPG combining futuristic urban culture, performance fashion, readable sci-fi equipment and colossal creature design. The palette should feel vivid and optimistic in inhabited areas, with contrast and atmosphere in dangerous zones. Neon is an accent, not a universal lighting solution.

Visual references previously cited for mood: colorful K-pop energy associated with Boy With Luv / Beep Beep. These are mood references only. Do not reproduce their music videos, styling, logos, choreography or likenesses.

## 2. Character quality bar
All four operatives require:
- original concept art and turnaround;
- clear silhouette and proportion sheet;
- high-quality humanoid 3D model;
- clean topology and deformation-aware edge flow;
- PBR material set;
- facial expression set;
- rig with body, hands and facial controls as scope allows;
- idle, locomotion, combat, dodge, hit, skill, ultimate and victory animations;
- LOD variants;
- mobile texture budget and compression;
- collision and attachment sockets;
- consistent scale and naming.

No primitive cube stand-ins in final presentation. Temporary greybox may be used internally only and must be replaced before visual acceptance.

## 3. Character identity preservation
- GATLING — TITAN PULSE
- BLIZZ — ZERO VEIL
- GREY — SYNAPSE EDGE
- VLAD — VESPER CROWN

These names/titles are fixed baseline. Costumes, faces, exact weapons and color schemes are not fully documented and remain proposals until approved.

## 4. KAIJU design requirements
Each creature must read clearly at mobile resolution:
- unique primary silhouette;
- recognizable head/limb profile;
- scale cues using environment and squad;
- physically plausible movement and weight;
- distinct attack anticipation and recovery;
- readable weak-point placement;
- phase-specific visual changes;
- restrained but impactful VFX;
- optimized rig and LODs.

KAIJU-000 is UNKNOWN THREAT EX. Its final appearance is not defined here. Keep its design confidential/placeholder until the owner approves the reveal.

## 5. Region art direction
- POP CITY: colorful city culture, signage, public spaces and warm social lighting.
- SKYLINE DISTRICT: layered skyline, rooftops, bridges and vertical traversal.
- NEON ARCADE: entertainment architecture, saturated accents, holographic play spaces.
- CRYSTAL FRONTIER: crystalline geology, refracted light and open vistas.
- ABYSS GARDEN: dense organic forms, layered foliage and atmospheric depth.
- KAIJU ZERO ZONE: high-threat visual language, environmental distortion and restrained use of the KAIJU-000 motif.

The six region names are baseline. Art descriptions are proposed directions.

## 6. Material and lighting standards
Use physically based materials where the device budget allows. Prefer baked lighting, reflection probes or simplified environment lighting for mobile. Reserve expensive real-time shadows for focal characters or boss moments. Materials must remain readable in both bright and dark environments. Avoid excessive bloom, chromatic aberration and full-screen distortion.

## 7. Animation standards
Animation must communicate weight, intent and timing:
- locomotion blend trees;
- anticipation and follow-through;
- hit reactions with directionality;
- root-motion use only when input authority remains clear;
- animation cancel windows defined by combat design;
- companion locomotion that avoids foot sliding where feasible;
- boss attacks with clear anticipation and recovery;
- synced team finishers only when performance and camera clarity permit.

## 8. Audio direction
Create original music and sound. K-pop-inspired tracks should have coherent rhythm, memorable hooks and human-sounding arrangement; do not generate imitation of named artists. Use separate stems where practical for gameplay intensity. SFX must communicate hit type, resonance state, enemy warning and UI state without excessive loudness.

## 9. Asset formats and pipeline
- 3D source: Blender project files where available.
- Runtime: glTF 2.0 / GLB.
- Textures: PNG/TGA source; KTX2/Basis or other supported compressed runtime format after testing.
- Audio: WAV source; compressed OGG/AAC runtime based on platform support.
- 2D UI: SVG/PNG source; optimized atlas output.
- Animation: embedded glTF or agreed interchange format; verify retargeting.
- Every imported asset needs origin, author, license, source URL, modification record and project usage rights.

## 10. Asset acceptance
No asset enters production without visual review, technical import test, mobile budget check, license/provenance record and named owner. Reject watermarked, ripped, unlicensed or incompatible assets. Preserve original source files separately from optimized runtime versions.
