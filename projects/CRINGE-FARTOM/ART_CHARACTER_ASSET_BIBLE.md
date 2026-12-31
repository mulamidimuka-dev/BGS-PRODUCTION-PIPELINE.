# ART, CHARACTER & ASSET BIBLE
## V1.0

## 1. Visual direction
**Hybrid anime-realistic characters + cinematic realistic environments.** The world is richly colored and visually vivid, not K-pop themed. Avoid an all-neon palette. Use saturated but controlled jewel tones, natural daylight, colored bounce light, rich material contrast and selective magical emission.

### Palette anchors
- Argent white / pearl chrome: protagonist identity and sacred Silver Blood.
- Matte black: tailoring, shadows, engraved ornament.
- Ruby / scarlet: vampire seals, Julius's first form, hostile blood magic.
- Royal violet / amethyst: awakened Julius and high-tier arcane systems.
- Sapphire blue: cold regions, noble magic and sky lighting.
- Emerald: forests, healing and ancient life.
- Antique gold: old noble houses and relics.
- Rose / magenta: limited accent for special magic and UI rarity, never dominant by default.

### Rendering rules
PBR materials, physically plausible roughness/metalness, layered cloth, groomed hair cards or strands appropriate to performance, facial shading, detailed normal/roughness maps, contact shadows, controlled bloom, volumetric lighting only where it adds value. Preserve readable silhouettes. No primitive placeholder cubes in final art. Blockout geometry is allowed only during development and must be tracked for replacement.

## 2. Cringe Fartom — protagonist
- Tall, elegant, athletic, elongated silhouette; visibly much taller than Julius.
- Silver-white/chrome hair, silver eyes, cross-shaped pupils.
- Serious aristocratic face; composed posture and economical movement.
- Long sharply tailored coat, pale matte-chrome/pearl-white base, matte-black and chrome ornaments, gothic vampiric motifs.
- Distinctive silhouette from front, side and back; coat tails and hair need controlled secondary motion.
- Original design. Inspiration may guide broad mood only; do not reproduce copyrighted Noblesse/Solo Leveling characters, costumes, logos, signature poses or exact face designs.

### Character modeling deliverables
Neutral A-pose/T-pose, front/side/back/three-quarter views, facial close-up, eye/pupil close-up, outfit detail callouts, material swatches, scale chart with Julius, rig hierarchy, blendshape list, animation list, LOD variants and texture budget. Use the exact reference images supplied by the user when available. Do not fabricate a claim of exact matching when the reference image cannot be accessed.

## 3. Julius — compact noble mechanical servant
Julius must be clearly shorter than Cringe Fartom but not tiny or toy-like. Target initial proportion: approximately 0.60–0.68 of Cringe Fartom's standing height, adjustable after silhouette review. The exact scale is a production target, not a locked real-world measurement.

### Shape language
A compact humanoid robot with expressive, readable proportions inspired by the Three.js RobotExpressive animation language, redesigned into an original aristocratic vampire-house attendant:
- Distinctive rounded/angled helmet-head with expressive face display.
- Cross-shaped luminous eyes, not a featureless black sphere.
- Small formal shoulder armor, tailored chest plate, compact waist and articulated limbs.
- Short split mechanical mantle/cape or coat panels that do not hide the silhouette.
- Refined hands and feet, visible mechanical joints and noble insignia.
- A small crest/cross emblem; avoid covering every surface with clutter.

### Julius color states
1. **Dormant servant:** matte black + vivid scarlet/red, restrained chrome trim, red cross motifs and red luminous eyes.
2. **Awakened companion:** royal violet / crimson armor accents, white cross emblems, bright cross pupils and silver detailing.

### Three.js source inspiration
Use the official Three.js RobotExpressive model as a motion/expressiveness reference only: https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive  
Check current repository license and model provenance before reuse. Do not assume that a model is cleared for redistribution merely because it is available in a public repository. Prefer creating an original Blender mesh and rig that preserves the expressive animation spirit. If the original GLB is used as a starting asset, record the exact source file, license, modifications and attribution.

### Julius Blender deliverables
Separate meshes for helmet, face display, torso, shoulder plates, forearms, hands, thighs, shins, boots, mantle and ornaments. Rig with expressive head/torso/arm/hand controls, mechanical joint limits and animation retargeting. Export GLB with named materials, skeleton, animations and collision proxy metadata. Produce front/back/left/right/three-quarter views, close-ups, scale chart, color variants and animation thumbnails.

### Julius animation list
Idle attentive, idle curious, walk formal, jog, sprint, stop/turn, inspect, point, wave, salute, bow, kneel, dialogue gestures, scan, interact, lever pull, door push, hit reaction, stagger, dodge, light attack, heavy attack, support attack, guard, protect-master, victory, repair, teleport/recall, awakened transformation and companion follow.

## 4. Other character classes
Create original designs for: lesser vampires, manor sentries, blood thralls, elite captains, High Vampires, noble-house leaders, archivists, smiths, neutral civilians, faction champions, corrupted vessels and major bosses. Every named major character needs a silhouette, color identity, role, motivation, voice/personality notes, equipment, combat behavior and story purpose. Avoid mass-producing recolors as unique characters.

## 5. Environment bible
Priority is environment fidelity and variety. Build a modular manor kit with consistent architectural scale:
- Exterior: approach road, gates, walls, courtyard, fountain, gardens, terraces, balconies, towers and roofline.
- Interior: foyer, grand staircase, gallery, library, banquet hall, conservatory, chapel, clockwork wing, servants' corridors, crypt, observatory, summit chamber and coffin sanctum.
- Materials: aged stone, carved wood, polished marble, stained glass, brass, iron, silver, velvet, glass, foliage and water.
- Set dressing: portraits, banners, books, candles, chandeliers, statues, clocks, reliquaries, armor stands, furniture, coffins, inscriptions and interactive mechanisms.
- Lighting: bright daytime exterior by default; interiors use daylight shafts, warm practical lights and vivid jewel-tone accents. Night/weather variants may be unlocked or scripted.

The manor must feel navigable and spatially coherent. Use a level map, room adjacency graph, vertical route plan, sightline plan, traversal tests and a landmark language.

## 6. Region and biome art
Use 36 world/region concepts as a future world library, not as a promise that all are open-world at launch: Argentum Sol, Noctis Basilica, Obsidian Crown, Platinum Dunes, Diamond Expanse, Velvet Eclipse, Solaris Fields, Azure Meridian, Emerald Dominion, Roseglass Coast, Glacier Cathedral, Crimson Plateau, Violet Tempest, Celestial Orchard, Iron Horizon, Copper Wastes, Moonlit Basin, Aether Islands, Prism Valley, Silent Tundra, Thunder Mesa, Nebula Garden, Fossil Kingdom, Aurora Reach, Obsidian Forest, Sunken Mirror, Titan Steppe, Lunar Citadel, Magnetic Expanse, Cloudbreaker, Crystal Rift, Scarlet Bloom, Frosted Platinum, Solar Ruins, Deep Cosmos and Infinity Atrium. Chapter map decides which region is built and when. Do not build 36 empty maps just to satisfy a count.

## 7. Coffin, talisman and noble key
- Coffin: floating silver-white/chrome ceremonial coffin with black matte chrome vampiric cross and line ornaments; engraved exactly: `343→???`, `CRINGE FARTOM`, `∆Ω∆`. Additional original inscriptions can surround these, but must not obscure exact text.
- Lid: physically animated hinge/slide system, controlled opening/closing, interior reveal.
- Interior: luxurious matte-black interior with bright silver/white diamond-like ornaments; do not imply real gemstones if the art direction wants magical crystal.
- Barrier: transparent crimson glass-like dome shaped to the coffin volume, visible refraction and magical seal lines. Talisman placement on a dedicated socket triggers a light burst and barrier dissolve.
- Key: noble chrome-white vampiric earring; a clear socket interaction; key rotates by itself and activates the coffin opening cinematic.
- Inscription inspection: close-up camera and readable localized text panel.

## 8. Asset provenance and acquisition
Initial candidate assets from the BGS Dropbox audit (2026-12-21): gothic architectural structures archive; free 3D anime characters GLB archive; fantasy races; dungeon monsters; locomotion packs; magic projectile VFX; graveyard and dungeon kits; Kenney environment/UI/audio packs; shared character/creature packs. Audit is historical and archives were not extracted/licensed in that report.

Before use, create `ASSET_REGISTER.csv` with columns: asset_id, file_name, exact_source_url_or_storage_path, creator, license, attribution, redistribution_allowed, commercial_use_allowed, modification_allowed, source_date, checksum_sha256, format, polygon_count, texture_sizes, rig, animations, target_use, optimization_status, approval_status. Unknown values must remain UNKNOWN. No asset enters a distributable build until its license and provenance are verified.

## 9. Blender pipeline
1. Inspect source asset and license.
2. Blockout proportions and silhouette.
3. Model clean topology; separate modular pieces.
4. UV unwrap and bake maps.
5. Create PBR materials and texture atlases where sensible.
6. Rig and add mechanical constraints/secondary motion.
7. Animate and validate loops/transitions.
8. Create LOD0/1/2 and collision meshes.
9. Export GLB; re-import into target engine.
10. Verify scale, axes, materials, skeleton, animation names and draw-call budget.
11. Record source file, Blender version, export settings and checksum.

## 10. Image reference requirements
Character sheet: orthographic front/back/left/right, three-quarter views, head close-up, eye close-up, hand/armor details, material swatches and scale chart.  
Environment sheet: exterior establishing view, floorplan/room graph, 3–5 key interiors, vertical section, lighting/material callouts, interactive props.  
HUD sheet: complete screen compositions with safe areas, readable text, control layout, selected/disabled/cooldown states and combat feedback.  
Images are visual guides, not rigged assets. Claude must create the actual Blender/engine assets.
