# GAMEPLAY SYSTEMS, UX/UI, COMBAT & CUSTOMIZATION
## V1.0

## 1. Character control
### Julius phase
Third-person exploration controller with walk, jog, sprint, jump where level design supports it, dodge/quick-step, interact, inspect, scan, light attack and support ability. Julius's compact size must be reflected in collision capsule, reach, animation retargeting and camera framing.

### Cringe Fartom phase
Third-person action controller with responsive acceleration, directional movement, dodge, sprint, jump/traversal where supported, lock-on optional, target switching, light/heavy attacks, skills, ultimate transformation and contextual interactions. Movement must feel controlled and weighty, not floaty.

## 2. Camera
- Default behind-the-back third-person follow camera.
- Dynamic combat camera moves closer and slightly offsets over the shoulder, without losing enemy telegraphs.
- Cinematic camera uses authored rails, framing, cuts and controlled camera shake.
- Camera wall collision, smoothing, occlusion fade, target framing and accessibility options required.
- Never use a permanently zoomed-in camera that hides nearby threats.

## 3. Combat model
Core loop: read enemy tell → position/dodge/parry or interrupt → create opening → execute attack/skill combo → manage resource/cooldown → finish or reposition. Enemy attack timing must be telegraphed by animation, VFX and audio.

Player combat requirements:
- Light/heavy strings, launch/knockback where justified, aerial follow-up only where readable.
- Dodge with brief invulnerability only if balance tests support it.
- Optional parry/counter system with clear timing feedback.
- Stagger/poise and boss phase transitions.
- Skills can be chained but need cooldown/resource costs and readable recovery.
- Enemy damage, health and resistances scale by region/difficulty, not by arbitrary health inflation.

## 4. Silver Blood magic
Original power family; visual signature is bright white/silver fluid-light with controlled black contrast and occasional crimson contamination.
1. **Argent Edge:** short-range silver blade arc.
2. **Whiteblood Lance:** precise ranged piercing attack.
3. **Silver Veil:** brief defensive shield/deflect.
4. **Cross Seal:** ground sigil that slows or marks enemies.
5. **Argent Chains:** bind or interrupt selected enemy classes.
6. **Silver Step:** short reposition/evade technique.
7. **Blood Echo:** delayed repeat of a prior strike.
8. **Noble Dominion:** high-cost area control, limited by boss immunity rules.
9. **White Chrome Ascension:** ultimate form with altered moveset and resource drain.
10. **Demon Form: White Chrome:** endgame transformation; silver-white armor/energy, black-white attack accents, unique movement and finishers.

The phrase “white blood” is a supernatural visual motif, not gore. Avoid graphic injury depictions. Combat effects should be stylized, non-gory and readable.

## 5. Julius companion AI
After Chapter 10, Julius is an autonomous companion with:
- Follow, wait, regroup, interact and support commands.
- Formation/spacing that avoids blocking the player or camera.
- Threat awareness, target selection, retreat when overwhelmed and revive/support rules if implemented.
- Optional auto-assist combat with configurable aggressiveness.
- Contextual scanning, hints and commentary, without solving every puzzle automatically.
- Companion trust/loyalty progression through story and quests.
- Companion customization and loadout.
- Safe fallback if navigation fails: teleport to a nearby valid follow point, never inside geometry or in front of the player.
- State machine or behavior tree with explicit states, cooldowns and debug visualization. Do not market the AI as sentient or claim a powerful general-purpose LLM is required.

## 6. Progression
Use a clear rising-power fantasy: early vulnerability, steady mastery, specialization, high-tier trials, endgame transformation. Do not copy another game's exact UI or progression implementation.

Progression tracks:
- Character level and XP from quests, discoveries and combat.
- Attribute points: vitality, power, control, agility and resonance.
- Skill tree with branches: Bloodcraft, Noble Authority, Mobility, Defense and Companion Synergy.
- Equipment rarity and meaningful affixes.
- Weapon/skill mastery from use and quest milestones.
- Region/chapter gates tied to story and boss milestones.
- Optional challenge ranks for execution and exploration; avoid making mandatory content depend on repetitive grinding.
- Chapter completion rewards, lore entries, cosmetics and crafting materials.

## 7. Equipment and inventory
Slots: weapon/focus, coat/outfit, gloves, boots, accessory 1, accessory 2, relic and companion module. Inventory categories: weapons, armor, accessories, materials, quest items, cosmetics, consumables and lore. Quest-critical objects cannot be accidentally sold or destroyed. Compare equipment with clear stat deltas and preview.

## 8. Deep customization (ZEPETO-like breadth, original BGS implementation)
### Cringe Fartom
Face presets and editable facial parameters; hair style/length/color; eyebrow/eye details; cross pupil style; eye glow; skin/material tone; body proportions within rig-safe bounds; coat/outfit layers; gloves, boots, belts, capes, jewelry, earrings, rings, weapons, aura, trails, idle poses, emotes and photo poses.

### Julius
Helmet/head variants, face-display expressions, eye shape and cross pupil, body plating, shoulder plates, forearm guards, hands, boots, short mantle, crest, cross ornaments, material/color variants, emissive accents, trails, gestures and companion pose.

### Editor UX
- Full-body 3D turntable, 360-degree rotation, zoom and reset.
- Category navigation, searchable/filterable item grid, color/material panel, before/after compare.
- Live preview with lighting presets and background stage.
- Save multiple presets, rename, duplicate, equip and revert.
- Locked items show clear unlock conditions; no fake buy buttons.
- Modular parts must be compatible with skeleton, clipping and animation constraints.
- Separate cosmetic appearance from gameplay stats unless a clearly explained equipment system intentionally combines them.

## 9. UI/UX visual language
Highly stylized, layered, premium RPG UI. Not a minimal generic mobile HUD.
- Custom frame language inspired by noble seals, engraved silver, enamel, glass and jewel-tone insets.
- Distinct typography hierarchy: readable display serif for headings + clean sans for data.
- Controlled ornamental borders; never reduce readability.
- Rarity colors and status colors must remain consistent.
- Responsive layout for 720×1600 portrait and landscape gameplay; safe areas and touch targets.
- Menus animate with purposeful transitions, not excessive bloom.

### Gameplay HUD
- Top-left: character portrait, name, level/rank, HP and resource bars.
- Top-center/near objective: main quest objective and distance.
- Top-right: minimap/compass, objective markers, small DEV/debug access only in development builds.
- Lower-right: skill buttons with cooldown, resource cost and state.
- Lower-center: dodge/evade, interact and contextual action as appropriate.
- Lower-left: movement joystick with configurable size/opacity.
- Boss UI: name/title, health segments, phase indicators and readable telegraph cues.
- Combat feedback: damage numbers optional and configurable, combo/rank indicator, hit confirm, stagger and cooldown feedback.
- Menus: character, skills, inventory, equipment, quests, map, codex, customization, settings and save/load.

### UI screen list
Boot/splash, title, save slots, character select (Julius only before awakening; Cringe after), HUD exploration, HUD combat, boss intro, pause, inventory, equipment, skills, attributes, quests, map, codex/lore, customization studio, companion management, world/region map, settings, accessibility, photo mode, game over/retry, chapter results and epilogue.

## 10. Save system
Autosave at chapter transitions, boss checkpoints, key story events and manual save points. Save version, chapter state, quest flags, inventory, equipment, XP/attributes, skill unlocks, customization presets, companion state, faction reputation, collectibles and settings. Add schema version and migration path. Corrupt-save recovery and multiple slots required.

## 11. Accessibility and options
Subtitle size/background, text language, camera shake, motion intensity, color contrast, aim/lock-on assist if needed, input remapping where supported, joystick size/opacity, hold/toggle options, difficulty presets and combat tutorial replay.
