# GAME DESIGN DOCUMENT — V1.1 EXPANDED
**K-POP KAIJU: NEXT GENERATION · BGS-013**

**Status:** Recovered Concept Master V1.1 approved 2026-11-28. GDD chapters 01-02 approved. This expanded GDD is DOCUMENTED; all additions beyond recovered decisions are PROPOSED / NOT LOCKED.

## 1. High concept
In the year 3047, humanity lives with the consequences of RESONANCE, a phenomenon that links people, technology, environments and colossal KAIJU lifeforms. A four-operative squad is drawn into the mystery of KAIJU-000, an entity classified UNKNOWN THREAT EX. The player explores six regions, builds a squad, studies KAIJU signatures and uses four numbered KAIJU RELICS whose resonance compatibility may determine the outcome of the conflict.

Genre: third-person 3D action-RPG.  
Structure: single-player with three AI companions; four-person active squad.  
World: semi-open, region-based, progressively loaded.  
Tone: colorful, adventurous, emotionally expressive, stylish and energetic.  
Platform target: Android-first, with Chrome mobile as the initial runtime validation environment.

## 2. Product pillars
- Four-character squad identity and tactical switching.
- Readable, responsive action combat.
- KAIJU encounters with scale, phases and discoverable vulnerabilities.
- Relic resonance and synchronization.
- Six visually distinct regions.
- K-pop-inspired presentation: bold color, fashion, performance energy and original music.
- Mobile-friendly controls and scalable performance.

## 3. Narrative premise (proposed expansion)
The world has adapted to RESONANCE, but its effects are unstable. Certain people can perceive and influence resonance patterns. The four operatives become linked to the numbered KAIJU RELICS. Each region reveals a different consequence of resonance, while KAIJU-000 remains an unresolved anomaly whose presence appears to distort the rules that govern other KAIJU.

This premise is a production proposal. The approved source confirms the year, phenomenon, threat and names, but not the detailed origin story, factions, dialogue or ending.

## 4. Main cast baseline
### GATLING — TITAN PULSE
Recovered identity. Proposed combat role: frontline breaker with heavy impact, armor pressure and team protection. Suggested gameplay verbs: brace, charge, interrupt, launch.

### BLIZZ — ZERO VEIL
Recovered identity. Proposed combat role: agile disruptor with evasive movement, precision windows and resonance concealment. Suggested gameplay verbs: phase, mark, evade, punish.

### GREY — SYNAPSE EDGE
Recovered identity. Proposed combat role: tactical controller who links targets, coordinates squad attacks and exposes weak points. Suggested gameplay verbs: connect, analyze, redirect, amplify.

### VLAD — VESPER CROWN
Recovered identity. Proposed combat role: mobile damage specialist with aerial/arc movement and high-risk combo windows. Suggested gameplay verbs: sweep, juggle, converge, finish.

These role definitions are proposed kits, not historical approvals. Preserve names and titles.

## 5. Combat system (proposed)
### Player controls
- Left virtual stick: movement.
- Right-side buttons: light attack, heavy attack, dodge, skill, ultimate.
- Context action: interact, climb or execute environmental action.
- Squad command: focus target, regroup, use support skill.
- Character switch: quick switch between the four squad members.

### Combat rhythm
1. Read enemy intent and telegraph.
2. Position, evade or guard.
3. Build pressure with basic attacks and skills.
4. Trigger resonance opportunities through matching damage types or squad links.
5. Stagger the enemy and expose a vulnerability.
6. Coordinate a team finisher or relic ability.

No combat action should require frame-perfect touch input on the reference phone. Inputs need generous windows and clear feedback.

### Combat readability
- Enemy attacks use silhouette, anticipation animation, ground markers and audio cues.
- Damage feedback distinguishes normal hit, armor damage, stagger, weakness and resistance.
- VFX must not obscure the player, boss silhouette or attack direction.
- Color alone must not encode critical information; pair it with icons and animation.

## 6. Squad and AI companion behavior (proposed)
Three companions accompany the player. AI states: follow, maintain formation, engage, support, avoid hazard, recover, revive/assist if such a system is approved. Companion AI must not consume the player's input focus. Squad commands should be optional, simple and accessible on touch screens.

Companion quality requirements:
- Stay within a configurable leash distance.
- Avoid standing in persistent hazard zones.
- Prioritize the player's current target unless commanded otherwise.
- Use support abilities on cooldown with context-aware conditions.
- Never repeatedly interrupt camera framing or block the player's movement.
- Provide a simple fallback behavior when navigation data is unavailable.

## 7. KAIJU and boss encounter design (proposed)
KAIJU categories may include scout, bruiser, ranged, controller and colossal boss. Do not create a fixed final roster until approved.

Every major encounter should include:
- A distinct silhouette and movement signature.
- At least three readable attack patterns.
- Clear telegraphs and safe/unsafe zones.
- One or more discoverable vulnerabilities.
- Phase transitions that change behavior, not just health.
- A recovery opportunity after a major attack.
- A performance budget for particles, shadows, animation and draw calls.

KAIJU-000 remains UNKNOWN THREAT EX. Its final form, origin, abilities and narrative outcome remain intentionally unrevealed in this specification.

## 8. KAIJU RELICS (proposed system framework)
Four numbered relics exist in the approved baseline. Exact official naming and mapping are NOT DOCUMENTED. Each relic data record should support:
- immutable relic ID;
- display name placeholder until approved;
- resonance family;
- compatibility profile;
- synchronization level;
- passive effect;
- active skill;
- visual/audio feedback;
- upgrade materials;
- unlock condition;
- balance metadata.

Synchronization should be earned through gameplay mastery, story milestones and deliberate use. Avoid mandatory repetitive grinding. Relic effects must be readable and balanced across all four operatives.

## 9. World and exploration
The world is semi-open, not one seamless open world. Each region is composed of authored zones connected by controlled transitions and progressive loading.

### POP CITY
Proposed role: introductory hub and social/cultural center. Activities: mission board, training space, character interactions, cosmetic preview and story staging.

### SKYLINE DISTRICT
Proposed role: vertical traversal and elevated urban combat. Activities: rooftop routes, scanning points, rescue encounters and aerial threats.

### NEON ARCADE
Proposed role: entertainment, rhythm and signal distortion. Neon should be localized to signs, effects and selected architecture, not applied everywhere.

### CRYSTAL FRONTIER
Proposed role: open crystalline landscapes and resonance anomalies. Activities: environmental puzzles, long-range threats and exploration rewards.

### ABYSS GARDEN
Proposed role: dense bio-environment with altered visibility and living hazards. Activities: tracking, environmental navigation and ambush encounters.

### KAIJU ZERO ZONE
Proposed role: high-threat endgame area associated with KAIJU-000. Activities, access conditions and final story are not locked.

The six names are baseline. The roles and activity lists above are proposals.

## 10. Core gameplay loop (proposed)
Prepare squad → select mission/region → deploy → explore and scan → encounter enemies → use squad and relic systems → complete objective → extract/return → collect rewards → improve characters/relics → unlock new missions and region sectors.

Mission types proposed: investigation, containment, defense, rescue, hunt, traversal challenge, relic trial and major boss operation. Keep mission objectives varied and avoid reskinning the same combat arena.

## 11. Progression (proposed)
Character progression: level, core attributes, skill nodes, equipment slots and cosmetic expression.  
Relic progression: synchronization, controlled upgrades and unlockable resonance techniques.  
Squad progression: companion AI improvements and team synergy bonuses.  
World progression: region access, mission chains, exploration records and story chapters.

Avoid pay-to-win, loot-box dependencies or mandatory online accounts. No monetization model is locked.

## 12. K-pop and performance layer
Use K-pop energy through:
- original songs and instrumental themes;
- performance-inspired pose language and choreography motifs;
- expressive character introductions and victory animations;
- fashion-forward but combat-functional outfits;
- rhythm-synchronized finishers and event presentation;
- optional music/ambience settings.

Do not reproduce existing melodies, lyrics, choreography sequences, artist likenesses, album art or trademarks. Music should be original and Korean + English only when that is the creative brief; do not force extra languages.

## 13. UX and accessibility requirements
- Touch-first control layout with adjustable size and opacity.
- Remappable skill positions where practical.
- Camera sensitivity and aim assist settings.
- Text size options and high-contrast critical indicators.
- Subtitle size/background and speaker labels.
- Vibration toggle.
- Color-independent enemy telegraphs.
- Pause and resume behavior that preserves mission state safely.
- Tutorial prompts that can be reviewed again.

## 14. Content scope and release strategy
Do not build six full regions before validating the core. Build a vertical slice with one representative zone, one playable operative, three AI companions, one standard KAIJU, one boss encounter, one relic interaction and the full mobile UI loop. Once stable, expand to all four operatives and six regions.

## 15. GDD acceptance criteria
- Every baseline fact is represented without contradiction.
- All proposed mechanics are labeled as proposals until approved.
- Each character has a unique combat role and clear control mapping.
- Combat is readable on a 720×1600 touch screen.
- One complete mission can be completed without external services.
- Companion AI does not prevent mission completion.
- One boss encounter demonstrates phases, telegraphs and vulnerability.
- Relic synchronization has visible and measurable effects.
- Region transitions do not cause uncontrolled memory growth.
- All licensed or third-party content has provenance and permission recorded.
